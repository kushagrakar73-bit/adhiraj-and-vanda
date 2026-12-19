// Opens and folds the little love note
document.addEventListener("DOMContentLoaded", function () {
  var button = document.getElementById("note-button");
  var note = document.getElementById("love-note");
  var label = document.getElementById("note-button-label");
  var icon = document.getElementById("note-button-icon");
  button.addEventListener("click", function () {
    var open = note.hidden;
    note.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Fold the note" : "Open your little love note";
    icon.textContent = open ? "↑" : "♡";
  });
});
