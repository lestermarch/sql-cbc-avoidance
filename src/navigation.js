export function flattenScenes(chapters) {
  return chapters.flatMap((chapter, chapterIndex) =>
    chapter.scenes.map((scene, sceneIndex) => ({
      chapter, scene, chapterIndex, sceneIndex,
      hash: `#${chapter.id}/${scene.id}`
    }))
  );
}

export function resolvePosition(items, hash) {
  const index = items.findIndex(item => item.hash === hash);
  return index < 0 ? 0 : index;
}

export function movePosition(position, delta, length) {
  return Math.max(0, Math.min(length - 1, position + delta));
}

export function firstInChapter(items, chapterId) {
  const index = items.findIndex(item => item.chapter.id === chapterId);
  return index < 0 ? 0 : index;
}
