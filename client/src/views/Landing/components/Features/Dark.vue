<template>
    <section class="dark:bg-black">
        <div class="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-20">
            <div class="flex flex-col gap-8 sm:gap-20 lg:flex-row-reverse items-center">
                
                <div class="md:w-1/2 md:text-start text-center">

                    <h2 class="mb-4 max-w-3xl text-3xl font-bold md:text-5xl dark:text-white">Modo oscuro para la fatiga visual</h2>
                    <p class="mb-6 max-w-lg text-sm text-gray-500 sm:text-base md:mb-10 lg:mb-12 dark:text-gray-300">
                        Cambia al Modo Oscuro para una interfaz de usuario visualmente atractiva y cómoda. Es perfecto
                        para trabajar de noche o en entornos con poca luz.
                    </p>

                    <ul class="flex flex-col md:items-start items-center">
                        <li v-for="item of items" class="mb-2 flex items-center">
                            <img src="https://assets.website-files.com/6458c625291a94a195e6cf3a/6458c625291a94a84be6cf60_check-mark.svg"
                                alt="" class="mr-2 inline-block h-4 w-4" />
                            <p class="text-gray-500 text-sm sm:text-base dark:text-gray-300">
                                {{ item }}
                            </p>
                        </li>
                    </ul>
                </div>

                <div class="w-full md:w-1/2">
                    <img class="" src="/imgs/DarkMode.png" alt="" />
                </div>
            </div>
        </div>
    </section>
</template>
<script>
export default {
    data() {
        return {
            items: [
                "Aumenta tu productividad con el elegante y moderno.",
                "Disfruta de una experiencia visualmente inmersiva.",
                "Personaliza tu experiencia de lista de tareas."
        ]

        }
    }
}
</script>