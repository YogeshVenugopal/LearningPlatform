import { Bookmark } from '../models/bookmark.model.js';
import { Note } from '../models/note.model.js';
import { Course } from '../models/course.model.js';
import { asyncHandler } from '../utils/async-handler.js';
import { notFound } from '../utils/api-error.js';

async function attachCourseSlug(items) {
  const courseIds = [...new Set(items.map((item) => item.lessonId?.courseId && String(item.lessonId.courseId)).filter(Boolean))];
  if (!courseIds.length) return items;
  const courses = await Course.find({ _id: { $in: courseIds } }).select('slug').lean();
  const slugByCourse = new Map(courses.map((course) => [String(course._id), course.slug]));
  return items.map((item) => ({ ...item, courseSlug: item.lessonId?.courseId ? slugByCourse.get(String(item.lessonId.courseId)) : undefined }));
}

export const listBookmarks = asyncHandler(async (req, res) => {
  // A lesson may have been removed by a curriculum re-seed; skip items whose
  // populated lesson no longer exists so the client never receives a dangling
  // reference (which would crash its render of the library page).
  const bookmarks = await Bookmark.find({ userId: req.user._id }).populate('lessonId', 'title slug moduleId courseId type').sort({ createdAt: -1 }).lean();
  const valid = bookmarks.filter((bookmark) => bookmark.lessonId);
  res.json({ success: true, data: { bookmarks: await attachCourseSlug(valid) } });
});
export const createBookmark = asyncHandler(async (req, res) => {
  const bookmark = await Bookmark.findOneAndUpdate({ userId: req.user._id, lessonId: req.body.lessonId }, { $setOnInsert: { userId: req.user._id, lessonId: req.body.lessonId } }, { upsert: true, new: true, runValidators: true }).lean();
  res.status(201).json({ success: true, data: { bookmark } });
});
export const deleteBookmark = asyncHandler(async (req, res) => {
  const bookmark = await Bookmark.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!bookmark) throw notFound('Bookmark');
  res.json({ success: true, data: { message: 'Bookmark removed.' } });
});
export const listNotes = asyncHandler(async (req, res) => {
  // Same orphan guard as listBookmarks: skip notes whose lesson was deleted.
  const notes = await Note.find({ userId: req.user._id }).populate('lessonId', 'title slug moduleId courseId').sort({ updatedAt: -1 }).lean();
  const valid = notes.filter((note) => note.lessonId);
  res.json({ success: true, data: { notes: await attachCourseSlug(valid) } });
});
export const createNote = asyncHandler(async (req, res) => {
  const note = await Note.create({ userId: req.user._id, ...req.body });
  res.status(201).json({ success: true, data: { note } });
});
export const updateNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, { body: req.body.body }, { new: true, runValidators: true }).lean();
  if (!note) throw notFound('Note');
  res.json({ success: true, data: { note } });
});
export const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!note) throw notFound('Note');
  res.json({ success: true, data: { message: 'Note deleted.' } });
});
