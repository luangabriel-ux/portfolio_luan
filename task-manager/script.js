class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.editingTaskId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.render();
    }

    initializeElements() {
        // Modal elements
        this.modal = document.getElementById('taskModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.taskForm = document.getElementById('taskForm');
        
        // Form elements
        this.taskTitle = document.getElementById('taskTitle');
        this.taskDescription = document.getElementById('taskDescription');
        this.taskPriority = document.getElementById('taskPriority');
        this.taskDueDate = document.getElementById('taskDueDate');
        this.taskCategory = document.getElementById('taskCategory');
        
        // Button elements
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.closeModal = document.getElementById('closeModal');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.clearCompletedBtn = document.getElementById('clearCompletedBtn');
        
        // Filter elements
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.searchInput = document.getElementById('searchInput');
        
        // Task list elements
        this.pendingTasks = document.getElementById('pendingTasks');
        this.progressTasks = document.getElementById('progressTasks');
        this.completedTasks = document.getElementById('completedTasks');
        
        // Count elements
        this.allCount = document.getElementById('allCount');
        this.pendingCount = document.getElementById('pendingCount');
        this.completedCount = document.getElementById('completedCount');
        this.pendingColumnCount = document.getElementById('pendingColumnCount');
        this.progressColumnCount = document.getElementById('progressColumnCount');
        this.completedColumnCount = document.getElementById('completedColumnCount');
        
        // Drag overlay
        this.dragOverlay = document.getElementById('dragOverlay');
    }

    bindEvents() {
        // Modal events
        this.addTaskBtn.addEventListener('click', () => this.openModal());
        this.closeModal.addEventListener('click', () => this.closeModalHandler());
        this.cancelBtn.addEventListener('click', () => this.closeModalHandler());
        this.taskForm.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Filter events
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });
        
        // Search event
        this.searchInput.addEventListener('input', (e) => this.setSearch(e.target.value));
        
        // Clear completed
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
        
        // Modal backdrop click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModalHandler();
        });
        
        // Drag and drop events
        this.setupDragAndDrop();
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModalHandler();
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.openModal();
            }
        });
    }

    setupDragAndDrop() {
        const taskLists = [this.pendingTasks, this.progressTasks, this.completedTasks];
        
        taskLists.forEach(list => {
            list.addEventListener('dragover', (e) => {
                e.preventDefault();
                list.classList.add('drag-over');
            });
            
            list.addEventListener('dragleave', () => {
                list.classList.remove('drag-over');
            });
            
            list.addEventListener('drop', (e) => {
                e.preventDefault();
                list.classList.remove('drag-over');
                
                const taskId = e.dataTransfer.getData('text/plain');
                const newStatus = list.dataset.status;
                this.updateTaskStatus(taskId, newStatus);
            });
        });
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    openModal(task = null) {
        this.editingTaskId = task ? task.id : null;
        this.modalTitle.textContent = task ? 'Editar Tarefa' : 'Nova Tarefa';
        
        if (task) {
            this.taskTitle.value = task.title;
            this.taskDescription.value = task.description || '';
            this.taskPriority.value = task.priority;
            this.taskDueDate.value = task.dueDate || '';
            this.taskCategory.value = task.category;
        } else {
            this.taskForm.reset();
        }
        
        this.modal.classList.add('active');
        this.taskTitle.focus();
    }

    closeModalHandler() {
        this.modal.classList.remove('active');
        this.editingTaskId = null;
        this.taskForm.reset();
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const taskData = {
            title: this.taskTitle.value.trim(),
            description: this.taskDescription.value.trim(),
            priority: this.taskPriority.value,
            dueDate: this.taskDueDate.value,
            category: this.taskCategory.value,
            createdAt: new Date().toISOString()
        };
        
        if (this.editingTaskId) {
            this.updateTask(this.editingTaskId, taskData);
        } else {
            this.addTask(taskData);
        }
        
        this.closeModalHandler();
    }

    addTask(taskData) {
        const task = {
            id: this.generateId(),
            status: 'pending',
            completed: false,
            ...taskData
        };
        
        this.tasks.push(task);
        this.saveTasks();
        this.render();
        this.showNotification('Tarefa adicionada com sucesso!');
    }

    updateTask(id, taskData) {
        const taskIndex = this.tasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
            this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...taskData };
            this.saveTasks();
            this.render();
            this.showNotification('Tarefa atualizada com sucesso!');
        }
    }

    deleteTask(id) {
        if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
            this.tasks = this.tasks.filter(task => task.id !== id);
            this.saveTasks();
            this.render();
            this.showNotification('Tarefa excluída com sucesso!');
        }
    }

    updateTaskStatus(id, newStatus) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.status = newStatus;
            task.completed = newStatus === 'completed';
            if (newStatus === 'completed') {
                task.completedAt = new Date().toISOString();
            }
            this.saveTasks();
            this.render();
            this.showNotification(`Tarefa movida para ${this.getStatusLabel(newStatus)}!`);
        }
    }

    getStatusLabel(status) {
        const labels = {
            pending: 'Pendentes',
            progress: 'Em Progresso',
            completed: 'Concluídas'
        };
        return labels[status] || status;
    }

    clearCompleted() {
        const completedCount = this.tasks.filter(task => task.completed).length;
        if (completedCount === 0) {
            this.showNotification('Não há tarefas concluídas para limpar.');
            return;
        }
        
        if (confirm(`Tem certeza que deseja excluir ${completedCount} tarefa(s) concluída(s)?`)) {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveTasks();
            this.render();
            this.showNotification(`${completedCount} tarefa(s) concluída(s) removida(s)!`);
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        this.render();
    }

    setSearch(term) {
        this.searchTerm = term.toLowerCase();
        this.render();
    }

    getFilteredTasks() {
        let filtered = this.tasks;
        
        // Apply status filter
        if (this.currentFilter !== 'all') {
            if (this.currentFilter === 'pending') {
                filtered = filtered.filter(task => !task.completed);
            } else if (this.currentFilter === 'completed') {
                filtered = filtered.filter(task => task.completed);
            }
        }
        
        // Apply search filter
        if (this.searchTerm) {
            filtered = filtered.filter(task => 
                task.title.toLowerCase().includes(this.searchTerm) ||
                (task.description && task.description.toLowerCase().includes(this.searchTerm))
            );
        }
        
        return filtered;
    }

    createTaskElement(task) {
        const taskElement = document.createElement('div');
        taskElement.className = `task-card priority-${task.priority}`;
        taskElement.draggable = true;
        taskElement.dataset.taskId = task.id;
        
        // Drag events
        taskElement.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', task.id);
            taskElement.classList.add('dragging');
        });
        
        taskElement.addEventListener('dragend', () => {
            taskElement.classList.remove('dragging');
        });
        
        const dueDate = task.dueDate ? new Date(task.dueDate) : null;
        const today = new Date();
        const isOverdue = dueDate && dueDate < today && !task.completed;
        const isDueSoon = dueDate && dueDate <= new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000) && !task.completed;
        
        taskElement.innerHTML = `
            <div class="task-header">
                <div class="task-title">${this.escapeHtml(task.title)}</div>
                <div class="task-actions">
                    <button class="task-action" onclick="taskManager.openModal(taskManager.tasks.find(t => t.id === '${task.id}'))" title="Editar">
                        ✏️
                    </button>
                    <button class="task-action" onclick="taskManager.deleteTask('${task.id}')" title="Excluir">
                        🗑️
                    </button>
                </div>
            </div>
            ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
            <div class="task-meta">
                <span class="task-category ${task.category}">${this.getCategoryLabel(task.category)}</span>
                ${task.dueDate ? `<span class="task-due-date ${isOverdue ? 'overdue' : isDueSoon ? 'due-soon' : ''}">${this.formatDate(task.dueDate)}</span>` : ''}
            </div>
        `;
        
        return taskElement;
    }

    getCategoryLabel(category) {
        const labels = {
            work: 'Trabalho',
            personal: 'Pessoal',
            study: 'Estudos',
            health: 'Saúde',
            other: 'Outros'
        };
        return labels[category] || category;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    updateCounts() {
        const all = this.tasks.length;
        const pending = this.tasks.filter(task => !task.completed).length;
        const completed = this.tasks.filter(task => task.completed).length;
        const progress = this.tasks.filter(task => task.status === 'progress').length;
        const pendingOnly = this.tasks.filter(task => task.status === 'pending').length;
        
        this.allCount.textContent = all;
        this.pendingCount.textContent = pending;
        this.completedCount.textContent = completed;
        this.pendingColumnCount.textContent = pendingOnly;
        this.progressColumnCount.textContent = progress;
        this.completedColumnCount.textContent = completed;
    }

    render() {
        // Clear task lists
        [this.pendingTasks, this.progressTasks, this.completedTasks].forEach(list => {
            const emptyState = list.querySelector('.empty-state');
            list.innerHTML = '';
            list.appendChild(emptyState);
        });
        
        // Get filtered tasks
        const filteredTasks = this.getFilteredTasks();
        
        // Group tasks by status
        const tasksByStatus = {
            pending: filteredTasks.filter(task => task.status === 'pending'),
            progress: filteredTasks.filter(task => task.status === 'progress'),
            completed: filteredTasks.filter(task => task.status === 'completed')
        };
        
        // Render tasks in each column
        Object.entries(tasksByStatus).forEach(([status, tasks]) => {
            const container = status === 'pending' ? this.pendingTasks : 
                            status === 'progress' ? this.progressTasks : 
                            this.completedTasks;
            
            const emptyState = container.querySelector('.empty-state');
            
            if (tasks.length === 0) {
                emptyState.style.display = 'block';
            } else {
                emptyState.style.display = 'none';
                tasks.forEach(task => {
                    container.appendChild(this.createTaskElement(task));
                });
            }
        });
        
        this.updateCounts();
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app
const taskManager = new TaskManager();

// Add some sample tasks for demonstration
if (taskManager.tasks.length === 0) {
    const sampleTasks = [
        {
            id: 'sample1',
            title: 'Finalizar projeto React',
            description: 'Completar o desenvolvimento do dashboard administrativo',
            priority: 'high',
            category: 'work',
            status: 'progress',
            completed: false,
            dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date().toISOString()
        },
        {
            id: 'sample2',
            title: 'Estudar TypeScript',
            description: 'Revisar conceitos avançados de tipagem',
            priority: 'medium',
            category: 'study',
            status: 'pending',
            completed: false,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date().toISOString()
        },
        {
            id: 'sample3',
            title: 'Exercícios matinais',
            description: 'Caminhada de 30 minutos no parque',
            priority: 'low',
            category: 'health',
            status: 'completed',
            completed: true,
            completedAt: new Date().toISOString(),
            createdAt: new Date().toISOString()
        }
    ];
    
    taskManager.tasks = sampleTasks;
    taskManager.saveTasks();
    taskManager.render();
}