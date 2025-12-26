<template>
    <button @click="disconnect">Deconnexion</button>
</template>

<script>
export default {
    inject: ["isActive"],



    methods: {
        disconnect() {
            this.isActive = undefined
            this.$router.push('/')
        }
    }
}
</script>

<style scoped>
button {
    border-radius: 2rem;
    padding: 5px;
    color: white;
    background-color: red;
    margin-left: 15px;
}
</style>