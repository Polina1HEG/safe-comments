// Получаем элементы страницы.
const form = document.querySelector("#comment-form");
const nameInput = document.querySelector("#name");
const commentInput = document.querySelector("#comment");
const message = document.querySelector("#form-message");
const commentsList = document.querySelector("#comments-list");
const commentCount = document.querySelector("#comment-count");

// Массив хранит комментарии только во время работы страницы.
let comments = [];
let nextId = 1;

// Создаём и отображаем карточку с помощью DOM-методов.
// Пользовательский текст устанавливается только через textContent.
function createCommentElement(comment, number) {
  const card = document.createElement("article");
  card.className = "comment-card";

  const top = document.createElement("div");
  top.className = "comment-top";

  const author = document.createElement("h3");
  author.className = "comment-author";
  author.textContent = comment.name;

  const commentNumber = document.createElement("span");
  commentNumber.className = "comment-number";
  commentNumber.textContent = `№ ${number}`;
  author.append(commentNumber);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Удалить";
  deleteButton.setAttribute("aria-label", `Удалить комментарий № ${number}`);
  deleteButton.addEventListener("click", () => {
    deleteComment(comment.id);
  });

  const text = document.createElement("p");
  text.className = "comment-text";
  text.textContent = comment.text;

  top.append(author, deleteButton);
  card.append(top, text);

  return card;
}

// Полностью обновляем список на основе массива данных.
function renderComments() {
  commentsList.replaceChildren();

  if (comments.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "Пока комментариев нет. Будьте первым!";
    commentsList.append(emptyState);
  } else {
    comments.forEach((comment, index) => {
      commentsList.append(createCommentElement(comment, index + 1));
    });
  }

  commentCount.textContent = `Всего: ${comments.length}`;
}

// Удаляем выбранную запись и перерисовываем список.
function deleteComment(id) {
  comments = comments.filter((comment) => comment.id !== id);
  renderComments();
}

// Проверяем данные и добавляем новый комментарий без перезагрузки.
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  if (name.length < 2 || name.length > 30) {
    message.textContent = "Имя должно содержать от 2 до 30 символов.";
    nameInput.focus();
    return;
  }

  if (text.length < 1 || text.length > 200) {
    message.textContent = "Комментарий должен содержать от 1 до 200 символов.";
    commentInput.focus();
    return;
  }

  const newComment = {
    id: nextId,
    name: name,
    text: text
  };

  nextId += 1;
  comments.push(newComment);

  message.textContent = "";
  form.reset();
  renderComments();
  nameInput.focus();
});

// Первоначальное отображение пустого списка.
renderComments();
