<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getOrders } from '@/api/reporting';

const orders = ref()
/*getOrders().then(data => {
  orders.value = data;
}); */

const addOrders = async () => {
  orders.value = await getOrders();
}

onMounted(() => {
  addOrders();
});


</script>

<template>
  <ul v-for="order in orders" :key="order.id">
    <li>{{ order.amount }}</li>
    <li>{{ order.description }}</li>
    <li>{{ order.created_time }}</li>
  </ul>

</template>

<style scoped></style>
