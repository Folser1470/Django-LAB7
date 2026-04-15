from django.shortcuts import render, redirect, get_object_or_404
from django.http import Http404
from .models import Article
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout

def index(request):
    return render(request, 'index.html')

def static_handler(request):
    return render(request, 'static_handler.html')

def archive(request):
    posts = Article.objects.all().order_by('-created_date')
    return render(request, 'archive.html', {'posts': posts})

def get_article(request, article_id):
    post = get_object_or_404(Article, id=article_id)
    return render(request, 'article.html', {'post': post})

def create_post(request):
    if request.user.is_anonymous:
        raise Http404("Доступ запрещён. Авторизуйтесь.")
    if request.method == "POST":
        title = request.POST.get("title", "").strip()
        text = request.POST.get("text", "").strip()
        errors = []
        if not title or not text:
            errors.append("Не все поля заполнены")
        elif Article.objects.filter(title=title).exists():
            errors.append("Статья с таким заголовком уже существует")
        if errors:
            form = {'title': title, 'text': text, 'errors': errors}
            return render(request, 'create_post.html', {'form': form})
        article = Article.objects.create(title=title, text=text, author=request.user)
        return redirect('get_article', article_id=article.id)
    return render(request, 'create_post.html', {'form': {}})

def register_view(request):
    if request.method == 'POST':
        username = request.POST.get('username', '').strip()
        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '').strip()
        password_confirm = request.POST.get('password_confirm', '').strip()
        errors = []
        if not username or not email or not password or not password_confirm:
            errors.append('Все поля обязательны для заполнения')
        elif password != password_confirm:
            errors.append('Пароли не совпадают')
        else:
            try:
                User.objects.get(username=username)
                errors.append('Пользователь с таким именем уже существует')
            except User.DoesNotExist:
                pass
        if errors:
            return render(request, 'register.html', {'form': {'username': username, 'email': email, 'errors': errors}})
        User.objects.create_user(username=username, email=email, password=password)
        return redirect('login')
    return render(request, 'register.html', {'form': {}})

def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username', '').strip()
        password = request.POST.get('password', '').strip()
        errors = []
        if not username or not password:
            errors.append('Введите логин и пароль')
        else:
            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)
                return redirect('articles')
            else:
                errors.append('Неверный логин или пароль')
        return render(request, 'login.html', {'form': {'username': username, 'errors': errors}})
    return render(request, 'login.html', {'form': {}})

def logout_user(request):
    logout(request)
    return redirect('articles')