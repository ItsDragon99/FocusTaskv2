import { ref } from "vue";

const user = ref(null); 

export function userData() {
  return { user };
}
