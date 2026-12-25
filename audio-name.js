/* Turns a line of a lesson into the name of its sound file.
   "Christmas tree" in the lesson "christmas"  ->  audio/christmas/christmas-tree.mp3
   Used by the website and by tools/make-audio.js, so both always agree. */
window.audioPath = function (lessonId, item) {
  if (item.audio) return item.audio;
  var name = item.en
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
  return "audio/" + lessonId + "/" + name + ".mp3";
};
