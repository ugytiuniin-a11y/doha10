function addCommentGeneric(button) {
  const container = button.parentElement;
  const input = container.querySelector(".commentInput");
  const commentsSection = container.querySelector(".commentsSection");

  const commentText = input.value.trim();
  if (commentText === "") {
    alert("من فضلك اكتب رأيك قبل الإرسال!");
    return;
  }

  const newComment = document.createElement("p");
  newComment.textContent = commentText;
  commentsSection.appendChild(newComment);

  input.value = "";
}
