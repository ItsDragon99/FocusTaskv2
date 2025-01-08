<template>
    <section class="relative">
        <div class="bg-cover bg-center bg-no-repeat flex items-center justify-center"
            style="background-image: url('/imgs/FeatureHome.jpg')">
            <div class="bg-black bg-opacity-50 w-full h-full absolute top-0 left-0"></div>

            <div class="relative z-10 mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20 text-center">
                <h1 class="mb-6 text-white max-w-3xl text-4xl font-bold md:mb-10 md:text-6xl lg:mb-12 leading-tight">
                    Organiza, Optimiza, Triunfa con FocusTask
                </h1>
                <h2 class="mb-8 text-white text-lg md:text-xl lg:text-2xl font-medium leading-relaxed">
                    Simplifica tu día y logra más con nuestra herramienta de gestión de tareas.
                </h2>
                <button >
                    <<router-link to='login' class="inline-flex items-center text-white bg-blue-600 
                  rounded-lg py-3 px-8 focus:outline-none transition duration-300 
                  hover:bg-blue-700 text-lg font-semibold shadow-lg">
                        Empieza ahora 
                    </router-link>
                </button>
            </div>
        </div>
    </section>
</template>