<template>
    <main>
        <div class="max-w-screen-xl mx-auto px-4 flex items-center justify-start h-screen md:px-8 dark:bg-black">
            <div class="max-w-lg mx-auto space-y-3 text-center">
                <h3 class="text-[#206BDE] font-semibold dark:text-white">
                    404 Error
                </h3>
                <p class="text-gray-800 text-4xl font-semibold sm:text-5xl dark:text-gray-300">
                    Page not found
                </p>
                <p class="text-gray-600 dark:text-gray-400">
                    Sorry, the page you are looking for could not be found or has been removed.
                </p>
                <div class="flex flex-wrap items-center justify-center gap-3">
                    <router-link to="/">
                        <a
                            class="block py-2 px-4 text-white font-medium bg-[#206BDE] duration-150 hover:bg-[#67acfa] active:bg-[#2082de] rounded-lg dark:bg-gray-700 dark:hover:bg-gray-600 dark:active:bg-gray-800">
                            Go back
                        </a></router-link>
                </div>
            </div>
        </div>
    </main>
</template>