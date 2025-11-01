<template>
    <section class="py-20 dark:bg-black">

        <div class="container px-4 mx-auto">

            <div class="max-w-3xl mx-auto mb-16 text-center">
                <h2 class="text-4xl font-bold lg:text-6xl dark:text-white">
                    Funciones poderosas
                    <br>
                    <span class="text-[#1b59b8] dark:text-[#4a90e2]">
                        para creadores poderosos
                    </span>
                </h2>
                <p class="text-xl font-normal lg:text-3xl my-7 dark:text-gray-300">
                    Elige el plan que mejor se adapte a ti
                </p>


            </div>

            <div class="flex flex-wrap items-stretch -mx-4">

                <div class="flex w-full mb-8 sm:px-4 md:w-1/2 lg:mb-0" 
                :class="[
                    plan.name === 'Pro' ? 'text-white dark:text-gray-300' : 'text-black dark:text-gray-300'
                ]" v-for="plan in plans" :key="plan.name">
                    <div class="flex flex-grow flex-col p-6 space-y-6 rounded border border-[#1d4fd82b] shadow sm:p-8" :class="[
                        plan.name === 'Pro' ? 'bg-[#1D4ED8] dark:bg-[#1a3a73]' : 'bg-white dark:bg-gray-800'
                    ]">

                        <div class="space-y-2">
                            <h4 class="text-2xl font-bold">{{ plan.name }}</h4>
                            <p class="flex items-center text-6xl font-bold">
                                MX${{ plan.price }}
                                <span class="text-xl ml-2 font-semibold">/mes</span>
                            </p>
                        </div>

                        <p class="mt-3 leading-relaxed">
                            {{ plan.subtitle }}
                        </p>

                        <ul class="flex-1 mb-6">

                            <li v-for="(benefit, index) of plan.benefitsEnabled" :key="index"
                                class="flex mb-2 space-x-2">

                                <svg v-if="benefit" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                                    fill="currentColor" class="flex-shrink-0 w-6 h-6" :class="[
                                        plan.name === 'Pro' ? 'text-white' : 'text-[#1D4ED8] dark:text-[#4a90e2]'
                                    ]">
                                    <path fill-rule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clip-rule="evenodd">
                                    </path>
                                </svg>

                                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                    class="w-6 h-6" :class="[
                                        plan.name === 'Pro' ? 'text-white' : 'text-[#1D4ED8] dark:text-[#4a90e2]'
                                    ]">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
                                    <path fill-rule="evenodd"
                                        d="M6.293 6.293a1 1 0 011.414 0L12 9.586l4.293-4.293a1 1 0 011.414 1.414L13.414 11l4.293 4.293a1 1 0 01-1.414 1.414L12 12.414l-4.293 4.293a1 1 0 01-1.414-1.414L10.586 11 6.293 6.707a1 1 0 010-1.414z"
                                        clip-rule="evenodd" />
                                </svg>

                                <span>{{ benefits[index] }}</span>

                            </li>

                        </ul>

                        <router-link :to="{ name: 'signup' }"
                            class="inline-block px-5 py-3 font-semibold tracking-wider text-center rounded transition-transform duration-300 transform hover:scale-105" :class="[
                                plan.name === 'Pro' ? 'text-[#1D4ED8] bg-white dark:bg-gray-300' : 'bg-[#1D4ED8] text-white dark:bg-[#4a90e2]'
                            ]">
                            {{ plan.price ? 'Empezar con Pro' : 'Empezar gratis' }}
                        </router-link>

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
            benefits: [
                'Tablero, recordatorios e inbox',
                'Colaboración en tiempo real',
                'Adjuntos y comentarios',
                'Hasta 3 proyectos propios',
                'Equipos de hasta 5 personas',
                'Proyectos ilimitados',
                'Equipos sin límite',
            ],
            plans: [
                {
                    name: 'Free',
                    subtitle: 'Todo lo necesario para organizarte tú y un equipo pequeño.',
                    price: 0,
                    benefitsEnabled: { 0: true, 1: true, 2: true, 3: true, 4: true, 5: false, 6: false }
                },
                {
                    name: 'Pro',
                    subtitle: 'Para equipos que crecen. Se paga con Stripe y se cancela cuando quieras.',
                    price: 99,
                    benefitsEnabled: { 0: true, 1: true, 2: true, 5: true, 6: true }
                }
            ]
        };
    }
}
</script>
