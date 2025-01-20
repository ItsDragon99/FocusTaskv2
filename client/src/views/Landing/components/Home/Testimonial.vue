<template>
    <section class="py-14 dark:bg-black">

        <div class="max-w-screen-xl mx-auto px-4 md:px-8">

            <div class="max-w-3xl mx-auto text-center">
                <h2 class="text-[#206bde] font-bold pb-6 text-2xl dark:text-white">
                    ¿Que opinan nuestros usuarios?
                </h2>

                <div v-for="(testimonial, index) in testimonials" :key="index" v-show="currentTestimonial === index">
                    <figure>
                        <blockquote>
                            <p class="text-gray-800 text-xl md:text-2xl font-semibold sm:text-2xl dark:text-gray-200">{{ testimonial.description }}</p>
                        </blockquote>
                        <div class="mt-6">
                            <img :src="testimonial.avatar" class="w-16 h-16 mx-auto rounded-full" />
                            <div class="mt-3">
                                <span class="block text-gray-800 font-semibold text-base md:text-xl dark:text-gray-200">{{ testimonial.name }}</span>
                                <span class="block text-gray-600 text-sm md:text-lg mt-0.5 dark:text-gray-400">{{ testimonial.title }}</span>
                            </div>
                        </div>
                    </figure>
                </div>
            </div>

            <div class="mt-6">
                <ul class="flex gap-x-3 justify-center">
                    <li v-for="(testimonial, index) in testimonials" :key="index">
                        <button class="w-2.5 h-2.5 rounded-full duration-150 ring-offset-2 ring-indigo-600 focus:ring"
                            :class="{ 'bg-indigo-600': currentTestimonial === index, 'bg-gray-300 dark:bg-gray-700': currentTestimonial !== index }"
                            @click="currentTestimonial = index"></button>
                    </li>
                </ul>
            </div>
        </div>

    </section>
</template>

<script>
export default {
    data() {
        return {
            currentTestimonial: 0,
            testimonials: [
                {
                    avatar: 'https://api.uifaces.co/our-content/donated/xZ4wg2Xj.jpg',
                    name: 'Martin Escobar',
                    title: 'Founder of Meta',
                    description: '"Esta aplicación ha transformado mi forma de trabajar. Ahora puedo gestionar mis proyectos con una claridad y eficiencia que nunca había tenido antes. Es indispensable para mi día a día."'
                },
                {
                    avatar: 'https://randomuser.me/api/portraits/women/79.jpg',
                    name: 'Angela Stian',
                    title: 'Product Designer',
                    description: '“Finalmente, una manera sencilla de mantener mis tareas bajo control. La interfaz es intuitiva y me ha permitido organizar mi flujo de trabajo de forma efectiva. ¡No podría estar más feliz con esta herramienta!”'
                },
                {
                    avatar: 'https://randomuser.me/api/portraits/men/86.jpg',
                    name: 'Karim Ahmed',
                    title: 'DevOp Engineer',
                    description: '“La mejor herramienta de productividad que he usado. La integración con mi equipo ha sido fluida, y los recordatorios me mantienen en camino para cumplir con los plazos sin esfuerzo.”'
                },
                {
                    avatar: 'https://randomuser.me/api/portraits/women/21.jpg',
                    name: 'Sofia Martinez',
                    title: 'Marketing Specialist',
                    description: '“Esta aplicación ha revolucionado mi manera de organizar campañas y proyectos. Los recordatorios y la colaboración en tiempo real han mejorado significativamente mi productividad.”'
                },
                {
                    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
                    name: 'Lucas Chen',
                    title: 'Freelance Developer',
                    description: '“Una herramienta indispensable para gestionar mis tareas y proyectos freelance. La posibilidad de personalizar recordatorios y colaborar con clientes ha simplificado mi trabajo de manera increíble.”'
                }
            ]

        };
    }
};
</script>
