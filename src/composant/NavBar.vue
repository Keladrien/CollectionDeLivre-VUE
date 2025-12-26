<template>
    <nav>
        <RouterLink to="/" v-if="this.isActive == undefined">
            <h1>Ma collection de livre</h1>
        </RouterLink>

        <RouterLink to="/" v-else>
            <h1>La collection de {{ getUser.firstName }}</h1>
        </RouterLink>

        <ul v-if="this.isActive == undefined">
            <li>
                <RouterLink to="/createuser">Nouvelle Utilisateur</RouterLink>
            </li>
            <li>
                <RouterLink to="/authentification">Connexion</RouterLink>
            </li>
        </ul>
        <ul v-else>
            <li>
                <RouterLink to="/collection">Ma Collection</RouterLink>
            </li>
            <li>
                <Disconnect />
            </li>

        </ul>
    </nav>
</template>

<script>
import Disconnect from './Disconnect.vue';


export default {
    inject: ['user', "isActive"],

    components: {
        Disconnect
    },

    computed: {
        getUser() {
            return this.user.find(user => user.id === this.isActive);
        }
    }

}
</script>

<style scoped>
ul {
    list-style: none;
    display: flex;
    align-items: center;
}

nav {
    background: #181b22;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

nav a {
    color: #eaeaf0;
    margin-left: 1rem;
    font-weight: 500;
    text-decoration: none;
}

nav a:hover {
    color: #5b7cfa;
}
</style>
