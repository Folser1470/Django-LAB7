// Находим все кнопки "свернуть" после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    var foldBtns = document.getElementsByClassName("fold-button");
    for (var i = 0; i < foldBtns.length; i++) {
        foldBtns[i].addEventListener("click", function(e) {
            // родительский элемент поста (.one-post)
            var post = e.target.closest('.one-post');
            if (!post) return;
            // переключение класса 'folded' у поста
            if (post.classList.contains('folded')) {
                post.classList.remove('folded');
                e.target.innerHTML = "свернуть";
            } else {
                post.classList.add('folded');
                e.target.innerHTML = "развернуть";
            }
        });
    }
});