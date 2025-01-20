<template>
  <section class="py-14 dark:bg-black">
    <div class="max-w-screen-xl mx-auto px-4 text-center text-gray-600 dark:text-gray-300 md:px-8">
      <div class="max-w-2xl mx-auto">
        <h3 class="text-gray-800 dark:text-gray-100 text-3xl font-semibold sm:text-4xl">
          Alcanza tus Metas con Facilidad
         </h3>
        <p class="mt-3">
          Simplifica tu vida diaria con FocusTask, tu compañero de lista de tareas intuitivo y poderoso.
        </p>
      </div>
      <div class="mt-12 ">
        <ul class="grid gap-y-8 gap-x-12 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
          <li v-for="(item, index) in features" :key="index" class="space-y-3">
            <div class="w-12 h-12 mx-auto bg-indigo-50 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 rounded-full flex items-center justify-center">
              <!-- SVG Icon will be inserted here -->
              <component :is="item.icon"></component>
            </div>
            <h4 class="text-lg text-gray-800 dark:text-gray-100 font-semibold">
              {{ item.title }}
            </h4>
            <p>
              {{ item.desc }}
            </p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Feature',
  data() {
    return {
      features: [
        {
          title: "Planificación Eficiente",
          desc: "Planifica tus tareas para una máxima productividad. "
        },
        {
          title: "Recordatorios Inteligentes",
          desc: "Mantente al tanto de los plazos importantes."
        },
        {
          title: "Colaboración sin Esfuerzo",
          desc: "Trabaja en equipo sin problemas."
        },
        {
          title: "Personaliza las Tareas a tu Preferencia",
          desc: "Adapta tus tareas para ajustarse a tu flujo de trabajo único."
        },
        {
          title: "Progreso y Rendimiento",
          desc: "Información sobre tu productividad y toma decisiones basadas en datos."
        },
        {
          title: "Gestión de Proyectos Agiles",
          desc: "Visualiza y rastrea tus proyectos con facilidad."
        },
      ],
    };
  },
};
</script>