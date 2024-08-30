<template>
    <section class="max-w-screen-xl mx-auto py-8 px-4 md:px-8">
        <div class="max-w-3xl mx-auto text-center">
            <div class="py-8">
                <h3 class="text-4xl text-gray-800 font-semibold md:text-5xl">
                    Únete a miles de usuarios que ya están organizando sus vidas de
                    <span class="text-[#206BDE]">manera eficiente.</span>
                </h3>
                <p class="text-gray-500 leading-relaxed mt-4 text-lg md:text-xl">
                    Transforma tu productividad con la herramienta preferida por miles. 
                    No esperes más para mejorar tu organización y eficiencia diaria.
                </p>
            </div>
            <router-link to='login'
                class="group px-6 py-3 text-white font-semibold bg-[#206BDE] rounded-full inline-flex items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                ¡Empieza ya!
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 ml-2 transition-transform duration-300 group-hover:translate-x-2"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6">
                    </path>
                </svg>
            </router-link>
        </div>
    </section>
</template>
