<template>
    <section class="text-gray-600 body-font dark:text-gray-400 dark:bg-black">
        <div class="container px-5 py-8 mx-auto">

            <div class="flex flex-col text-center items-center w-full mb-14">
                <h2 class="sm:text-sm md:text-2xl text-[#206bde] tracking-widest font-medium title-font dark:text-[#4a90e2]">
                    Features
                </h2>
                <h1 class="sm:text-3xl text-2xl md:text-4xl font-medium title-font text-gray-900 dark:text-white">
                    Todo lo que necesitas para <br> ser más productivo
                </h1>
                <p class="pt-5 text-base md:text-2xl w-11/12 md:w-3/4 dark:text-gray-300">
                    Transforma tu productividad con nuestra app de tareas: recordatorios inteligentes,
                    integración perfecta y una interfaz intuitiva para que alcances tus metas sin esfuerzo.
                </p>
            </div>

            <div class="flex flex-wrap -m-4">

                <div class="p-4 md:w-1/3" v-for="card in cards" :key="card.name">

                    <div class="flex rounded-lg h-full bg-gray-100 p-8 flex-col dark:bg-gray-800">

                        <div class="flex items-center mb-3">

                            <div
                                class="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-indigo-500 text-white flex-shrink-0">

                                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                                    stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                                </svg>

                            </div>

                            <h2 class="text-gray-900 text-lg title-font font-medium dark:text-white">
                                {{ card.name }}
                            </h2>
                        </div>

                        <div class="flex-grow">
                            <p class="leading-relaxed text-base dark:text-gray-300">
                                {{ card.description }}
                            </p>
                            <router-link to="/features" class="mt-3 text-indigo-500 inline-flex items-center dark:text-indigo-400">
                                Learn More
                                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                                    stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
                                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                                </svg>
                            </router-link>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    </section>
</template>

<script>
export default {
    data() {
        return {
            cards: [
                {
                    name: 'Planificación diaria',
                    description: 'Organiza tus tareas diarias de manera eficiente y prioriza tus actividades para maximizar tu productividad. Mantén un seguimiento detallado de tus pendientes y logra tus objetivos diarios con facilidad.'
                },
                {
                    name: 'Colaboración en equipo',
                    description: 'Trabaja junto con otros de manera fluida y eficiente. Comparte tareas, proyectos y actualizaciones en tiempo real. Facilita la comunicación y coordinación entre los miembros de tu equipo para alcanzar metas comunes.'
                },
                {
                    name: 'Recordatorios inteligentes',
                    description: 'Nunca olvides una tarea importante con nuestros recordatorios inteligentes. Recibe notificaciones oportunas y personalizadas para mantenerte al tanto de tus responsabilidades y cumplir con tus plazos sin estrés.'
                }
            ]

        }
    }
}
</script>