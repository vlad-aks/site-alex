// Данные чек-листа
const checklistData = [
    {
        id: 'profile',
        title: 'Настройка профиля и основы',
        description: 'Базовые элементы для сильного присутствия в LinkedIn',
        icon: 'user',
        color: 'blue',
        tasks: [
            {
                id: 'task-1',
                text: 'Определи свою целевую должность - Пропиши её в Title/Headline'
            },
            {
                id: 'task-2',
                text: 'Измени в настройках регион - В котором хочешь работать (важно, чтобы SSI был выше 40 и профайл активный до этих изменений)'
            },
            {
                id: 'task-3',
                text: 'Подпишись на вакансии - На целевую должность в желаемом регионе'
            },
            {
                id: 'task-4',
                text: 'Загрузи профессиональное фото - На однотонном фоне'
            },
            {
                id: 'task-5',
                text: 'Добавь в Headline ключевые hard скилы - (для технических специальностей), индустрию и достижения через "," или "|"'
            },
            {
                id: 'task-6',
                text: 'Измени индустрию - На целевую или на ту, где у тебя основные компетенции и опыт'
            },
            {
                id: 'task-7',
                text: 'Установи релевантный background image - Выбери профессиональное изображение обложки'
            },
            {
                id: 'task-8',
                text: 'Заполни раздел About - В стиле: сторилайн или буллиты. Используй ключевые слова из вакансий и принцип SEO оптимизации'
            }
        ]
    },
    {
        id: 'experience',
        title: 'Опыт и достижения',
        description: 'Оптимизируй свою рабочую историю',
        icon: 'briefcase',
        color: 'green',
        tasks: [
            {
                id: 'task-9',
                text: 'Добавь все релевантные позиции опыта - Включая волонтерство и проекты'
            },
            {
                id: 'task-10',
                text: 'Опиши достижения в буллитах - Используй цифры и метрики'
            },
            {
                id: 'task-11',
                text: 'Добавь медиа к опыту - Скриншоты, презентации, ссылки'
            },
            {
                id: 'task-12',
                text: 'Убери нерелевантный опыт - Сфокусируйся на целевой должности'
            }
        ]
    },
    {
        id: 'education',
        title: 'Образование и сертификаты',
        description: 'Академические достижения и профессиональные сертификаты',
        icon: 'graduation-cap',
        color: 'purple',
        tasks: [
            {
                id: 'task-13',
                text: 'Добавь высшее образование - Укажи вуз, специальность, годы'
            },
            {
                id: 'task-14',
                text: 'Включи курсы и сертификаты - Особенно релевантные целевой должности'
            },
            {
                id: 'task-15',
                text: 'Добавь онлайн-курсы - Coursera, Udemy, Stepik и другие'
            },
            {
                id: 'task-16',
                text: 'Укажи достижения в учебе - Диплом с отличием, стипендии'
            }
        ]
    },
    {
        id: 'skills',
        title: 'Навыки и профессиональная сеть',
        description: 'Развивай портфель навыков и профессиональные связи',
        icon: 'lightbulb',
        color: 'orange',
        tasks: [
            {
                id: 'task-17',
                text: 'Добавь минимум 15 ключевых навыков - Включая hard и soft skills'
            },
            {
                id: 'task-18',
                text: 'Пройди тесты по навыкам - Получи бейджи подтверждения'
            },
            {
                id: 'task-19',
                text: 'Попроси рекомендации - У коллег, руководителей, клиентов'
            },
            {
                id: 'task-20',
                text: 'Напиши рекомендации другим - Это увеличит вероятность получить рекомендации в ответ'
            },
            {
                id: 'task-21',
                text: 'Добавь релевантные проекты - В раздел Projects'
            },
            {
                id: 'task-22',
                text: 'Укажи языки которыми владеешь - С уровнем proficiency'
            },
            {
                id: 'task-23',
                text: 'Подключи GitHub (для IT) - Покажи свои проекты'
            },
            {
                id: 'task-24',
                text: 'Добавь портфолио/персональный сайт - Ссылку в контакты'
            },
            {
                id: 'task-25',
                text: 'Увеличь сеть контактов - Добавляй релевантных специалистов'
            }
        ]
    },
    {
        id: 'content',
        title: 'Контент и профессиональная активность',
        description: 'Демонстрируй экспертизу и развивай профессиональные отношения',
        icon: 'pen-tool',
        color: 'pink',
        tasks: [
            {
                id: 'task-26',
                text: 'Добавь релевантные статьи, научные работы, патенты - Покажи свою экспертизу через публикации'
            },
            {
                id: 'task-27',
                text: 'Укажи современные и релевантные профессиональные награды - Включи актуальные профессиональные достижения'
            },
            {
                id: 'task-28',
                text: 'Используй ключевые слова, по которым тебя ищут рекрутеры - Интегрируй термины, которые рекрутеры используют для поиска кандидатов'
            },
            {
                id: 'task-29',
                text: 'Подпишись на компании, где хочешь работать - Следи за обновлениями целевых работодателей'
            },
            {
                id: 'task-30',
                text: 'Укажи известные вузы и компании, с которыми ты связан - Подчеркни связи с престижными учреждениями'
            },
            {
                id: 'task-31',
                text: 'Сделай welcome пост - Напиши вовлекающий пост-знакомство'
            },
            {
                id: 'task-32',
                text: 'Сделай профессиональный пост о теме на которой ты специализируешься - Создай контент, демонстрирующий твою экспертизу'
            },
            {
                id: 'task-33',
                text: 'Закрепи посты в раздел Featured - Покажи свои лучшие посты в разделе Featured'
            }
        ]
    },
    {
        id: 'eticet',
        title: 'Профессиональный этикет',
        description: 'Лучшие практики профессионального общения и успеха',
        icon: 'clock',
        color: 'indigo',
        tasks: [
            {
                id: 'task-34',
                text: 'Отвечай рекрутерам в течение 48 часов - Поддерживай профессиональную отзывчивость'
            },
            {
                id: 'task-35',
                text: 'Не забудь написать нам, когда получишь оффер - Поделись историей успеха с командой LinkedIn PUMP'
            },
        ]
    }
];

// Иконки SVG
const icons = {
    user: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>`,
    briefcase: `<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect>`,
    'graduation-cap': `<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>`,
    lightbulb: `<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>`,
    'pen-tool': `<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"></path><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"></path><path d="m2.3 2.3 7.286 7.286"></path><circle cx="11" cy="11" r="2"></circle>`,
    chevron: `<path d="m6 9 6 6 6-6"></path>`,
    clock: `<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>`,
};

class LinkedInChecklist {
    constructor() {
        this.tasks = this.loadTasks();
        this.init();
    }

    init() {
        this.renderChecklist();
        this.setupEventListeners();
        this.updateProgress();
    }

    loadTasks() {
        const saved = localStorage.getItem('linkedin-checklist');
        if (saved) {
            return JSON.parse(saved);
        }

        // Создаем начальное состояние
        const tasks = {};
        checklistData.forEach(section => {
            section.tasks.forEach(task => {
                tasks[task.id] = false;
            });
        });
        return tasks;
    }

    saveTasks() {
        localStorage.setItem('linkedin-checklist', JSON.stringify(this.tasks));
    }

    renderChecklist() {
        const container = document.getElementById('checklist-sections');
        container.innerHTML = checklistData.map(section => this.renderSection(section)).join('');
    }

    renderSection(section) {
        const tasksCompleted = section.tasks.filter(task => this.tasks[task.id]).length;
        const totalTasks = section.tasks.length;
        const isExpanded = tasksCompleted < totalTasks; // Автоматически раскрывать если есть незавершенные

        return `
            <div class="card" data-section="${section.id}">
                <div class="card-header">
                    <button class="section-toggle" data-section="${section.id}">
                        <div class="flex items-start sm:items-center space-x-3">
                            <div class="section-icon bg-${section.color}-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-white">
                                    ${icons[section.icon]}
                                </svg>
                            </div>
                            <div class="min-w-0 flex-1">
                                <h3 class="text-lg sm:text-xl font-semibold text-gray-900 break-words">${section.title}</h3>
                                <p class="text-sm text-gray-600 mt-1 break-words">${section.description}</p>
                            </div>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="chevron w-5 h-5 text-gray-400 ${isExpanded ? 'rotated' : ''}">
                            ${icons.chevron}
                        </svg>
                    </button>
                </div>
                <div class="section-content ${isExpanded ? 'expanded' : ''}">
                    <div class="card-content">
                        <div class="space-y-3 sm:space-y-4">
                            ${section.tasks.map(task => this.renderTask(task)).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderTask(task) {
    const isChecked = this.tasks[task.id];
    const parts = task.text.split(' - ');
    
    return `
        <div class="flex items-start space-x-3">
            <div class="checkbox ${isChecked ? 'checked' : ''}" data-task="${task.id}" id="${task.id}"></div>
            <label class="task-label flex-1 text-gray-700 cursor-pointer text-sm sm:text-base" for="${task.id}">
                ${parts.length === 2 
                    ? `<strong class="break-words">${parts[0]}</strong> - <span class="break-words">${parts[1]}</span>`
                    : `<span class="break-words">${task.text}</span>`
                }
            </label>
        </div>
    `;
}

    setupEventListeners() {
        // Переключение секций
        document.addEventListener('click', (e) => {
            if (e.target.closest('.section-toggle')) {
                const button = e.target.closest('.section-toggle');
                const sectionId = button.dataset.section;
                this.toggleSection(sectionId);
            }

            // Клик по чекбоксу
            if (e.target.closest('.checkbox')) {
                const checkbox = e.target.closest('.checkbox');
                const taskId = checkbox.dataset.task;
                this.toggleTask(taskId);
            }

            // Клик по label задачи
            if (e.target.closest('.task-label')) {
                const label = e.target.closest('.task-label');
                const taskId = label.getAttribute('for');
                if (taskId) {
                    this.toggleTask(taskId);
                }
            }

            // Переключение языка
            if (e.target.closest('.language-btn')) {
                const button = e.target.closest('.language-btn');
                this.toggleLanguage(button);
            }
        });
    }

    toggleSection(sectionId) {
        const section = document.querySelector(`[data-section="${sectionId}"]`);
        const content = section.querySelector('.section-content');
        const chevron = section.querySelector('.chevron');

        content.classList.toggle('expanded');
        chevron.classList.toggle('rotated');
    }

    toggleTask(taskId) {
        this.tasks[taskId] = !this.tasks[taskId];
        this.saveTasks();
        this.updateTaskUI(taskId);
        this.updateProgress();
    }

    updateTaskUI(taskId) {
        const checkbox = document.querySelector(`[data-task="${taskId}"]`);
        if (checkbox) {
            checkbox.classList.toggle('checked', this.tasks[taskId]);
        }
    }

    updateProgress() {
        const totalTasks = Object.keys(this.tasks).length;
        const completedTasks = Object.values(this.tasks).filter(Boolean).length;
        const percentage = (completedTasks / totalTasks) * 100;

        // Обновляем прогресс бар
        const progressFill = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-text');

        if (progressFill) {
            progressFill.style.width = `${percentage}%`;
        }

        if (progressText) {
            progressText.textContent = `${completedTasks} из ${totalTasks} выполнено`;
        }

        // Анимация при завершении всех задач
        if (completedTasks === totalTasks && totalTasks > 0) {
            this.celebrateCompletion();
        }
    }

    toggleLanguage(button) {
        const buttons = document.querySelectorAll('.language-btn');
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Здесь можно добавить логику смены языка
        const isRussian = button.textContent === 'РУС';
        console.log('Language changed to:', isRussian ? 'Russian' : 'English');
    }

    celebrateCompletion() {
        // Простая анимация завершения
        document.body.style.animation = 'pulse 0.5s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new LinkedInChecklist();
});

// Добавляем CSS для анимации pulse
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
    }
`;
document.head.appendChild(style);