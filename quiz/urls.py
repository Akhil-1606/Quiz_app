from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="home"),
    path("register/", views.register, name="register"),
    path("login/", views.login, name="login"),
    path("logout/", views.logout_view, name="logout"),
    path("quiz/", views.quiz, name="quiz"),
    path("result/", views.result, name="result"),
    path("quiz/submit/", views.quiz_submit, name="quiz_submit"),
    path("quiz/result/<int:result_id>/", views.result, name="quiz_result"),
]
