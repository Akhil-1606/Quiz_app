from django.contrib import admin
from .models import Quiz, QuizResult


class QuizResultAdmin(admin.ModelAdmin):
    list_display = ("user", "right", "wrong", "not_answered", "total", "taken_at")
    list_filter = ("taken_at",)
    search_fields = ("user__username",)


admin.site.register(Quiz)
admin.site.register(QuizResult, QuizResultAdmin)
