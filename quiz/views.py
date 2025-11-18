from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login as auth_login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from .models import Quiz, QuizResult
import json


def index(request):
    return render(request, "index.html")


def register(request):
    if request.method == "POST":
        username = request.POST.get("username")
        email = request.POST.get("email")
        password1 = request.POST.get("password1")
        password2 = request.POST.get("password2")

        if (
            User.objects.filter(username=username).exists()
            or User.objects.filter(email=email).exists()
        ):
            messages.error(request, "Account already exists")
            return render(request, "register.html")

        User.objects.create_user(username=username, email=email, password=password1)
        messages.success(request, "Account created successfully! Please login.")
        return redirect("login")
    return render(request, "register.html")


def login(request):
    if request.method == "POST":
        username = request.POST.get("username")
        password = request.POST.get("password")

        user = authenticate(username=username, password=password)
        if user:
            auth_login(request, user)
            return redirect("home")
        else:
            messages.error(request, "Invalid username or password")
    return render(request, "login.html")


def logout_view(request):
    logout(request)
    return redirect("home")


@login_required
def quiz(request):
    questions = Quiz.objects.all()
    return render(request, "quiz.html", {"question": questions})


@login_required
@csrf_exempt
def quiz_submit(request):
    if request.method == "POST":
        data = json.loads(request.body)
        answers = data.get("answers", [])
        questions = list(Quiz.objects.all())
        total = len(questions)

        right = wrong = not_answered = 0
        detailed_answers = []

        for i, q in enumerate(questions):
            if i < len(answers) and answers[i] is not None:
                option_text = [q.option1, q.option2, q.option3, q.option4][answers[i]]
                if option_text == q.answer:
                    right += 1
                    status = "Right"
                else:
                    wrong += 1
                    status = "Wrong"
            else:
                option_text = None
                not_answered += 1
                status = "Not Answered"

            detailed_answers.append(
                {
                    "question": q.question,
                    "user_answer": option_text,
                    "correct_answer": q.answer,
                    "status": status,
                }
            )

        # Save result totals only
        result = QuizResult.objects.create(
            user=request.user,
            right=right,
            wrong=wrong,
            not_answered=not_answered,
            total=total,
        )

        # Store detailed answers in session to show on result page
        request.session["detailed_answers"] = detailed_answers

        return redirect(f"/quiz/result/{result.id}/")


@login_required
def result(request, result_id):
    result = QuizResult.objects.get(id=result_id, user=request.user)
    detailed_answers = request.session.pop("detailed_answers", [])
    return render(
        request, "result.html", {"result": result, "detailed_answers": detailed_answers}
    )
