const { createApp } = Vue;

        createApp({
            data() {
                return {
                    // POIN 4: Data untuk v-model binding
                    newTask: '',
                    filter: 'all',
                    tasks: [
                        { id: 1, text: 'Belajar Vue.js', completed: false },
                        { id: 2, text: 'Membuat To-Do List', completed: false },
                        { id: 3, text: 'Mengerjakan Tugas', completed: false }
                    ]
                }
            },

            // POIN 4: COMPUTED PROPERTIES
            computed: {
                // Total semua tugas
                totalTasks() {
                    return this.tasks.length;
                },

                // Tugas yang belum selesai
                activeTasks() {
                    return this.tasks.filter(task => !task.completed).length;
                },

                // Tugas yang sudah selesai
                completedTasks() {
                    return this.tasks.filter(task => task.completed).length;
                },

                // Filter tugas berdasarkan status
                // POIN 3: Menggunakan operator kondisi
                filteredTasks() {
                    if (this.filter === 'active') {
                        return this.tasks.filter(task => !task.completed);
                    } else if (this.filter === 'completed') {
                        return this.tasks.filter(task => task.completed);
                    } else {
                        return this.tasks;
                    }
                }
            },

            // POIN 4: METHODS PROPERTIES
            methods: {
                // Tambah tugas baru
                addTask() {
                    if (this.newTask.trim()) {
                        this.tasks.push({
                            id: Date.now(),
                            text: this.newTask,
                            completed: false
                        });
                        this.newTask = ''; // Reset input
                    }
                },

                // Toggle status tugas (selesai/belum)
                toggleTask(id) {
                    const task = this.tasks.find(t => t.id === id);
                    if (task) {
                        task.completed = !task.completed;
                    }
                },

                // Hapus tugas
                deleteTask(id) {
                    this.tasks = this.tasks.filter(t => t.id !== id);
                }
            },

            // POIN 5: WATCHER
            watch: {
                // Watch perubahan filter
                filter(newFilter) {
                    console.log(`🔍 Filter berubah ke: ${newFilter}`);
                    console.log(`📊 Menampilkan ${this.filteredTasks.length} tugas`);
                },

                // Watch perubahan tasks (deep watch)
                tasks: {
                    handler(newTasks) {
                        console.log(`📝 Total tugas: ${newTasks.length}`);
                        console.log(`✅ Selesai: ${this.completedTasks}`);
                        console.log(`⏳ Aktif: ${this.activeTasks}`);
                    },
                    deep: true
                },

                // Watch completed tasks untuk alert
                completedTasks(newCount, oldCount) {
                    if (newCount > oldCount) {
                        console.log('🎉 Selamat! Anda menyelesaikan tugas!');
                    }
                },

                // Watch jika tugas terlalu banyak
                totalTasks(newTotal) {
                    if (newTotal > 10) {
                        console.warn('⚠️ Anda memiliki lebih dari 10 tugas!');
                    }
                }
            }
        }).mount('#app');