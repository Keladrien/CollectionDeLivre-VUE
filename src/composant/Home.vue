<template>
    <div class="searchBar">
        <div>
            <input type="text" name="search" id="search" v-model="search" @keyup.enter="fetchDataFromAPI"
                placeholder="Livre à rechercher">
            <button @click="fetchDataFromAPI">🔎</button>
        </div>



    </div>
    <div class="cardHolder">
        <div v-for="livre in this.data.items" class="card">
            <div>
                <h2>{{ livre.volumeInfo.title }}</h2>
                <h3 v-for="auteur in livre.volumeInfo.authors">Auteur : {{ auteur }}</h3>
            </div>

            <img :src="livre.volumeInfo.imageLinks?.smallThumbnail || 'https://via.placeholder.com/200'" alt=""
                @click="seeDetail(livre.id)">
            <div>
                <button @click="seeDetail(livre.id)">Voir les details</button>

                <button :id="livre.id" v-show="this.isActive" @click="addCollection(livre.id)">Ajouter à ma
                    collection</button>
            </div>

        </div>
    </div>




</template>

<script>
export default {
    inject: ['user', "isActive"],

    data() {
        return {
            search: "",
            data: { items: [] },
            activeUser: ""

        }
    },



    computed: {
        formatSearch() {
            return this.search.replaceAll(" ", "+");
        },

    },
    methods: {
        async fetchDataFromAPI() {
            const apiUrl = "https://www.googleapis.com/books/v1/volumes?q=" + this.formatSearch;

            console.log(apiUrl)

            const response = await fetch(apiUrl)
            if (!response.ok) {
                throw new Error(response.status)
            }
            this.data = await response.json();
        },

        addCollection(idToPush) {
            this.activeUser = this.user.find(user => user.id === this.isActive)
            this.activeUser.collection.push([{ id: idToPush, read: false }])
            console.log(this.activeUser.collection)
        },

        seeDetail(id) {
            this.$router.push({ name: "details", params: { id: id } })
        }



    },

}
</script>

<style scoped>
.container {
    max-width: 1200px;
    margin: auto;
    padding: 2rem;
}

.cardHolder {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 2rem;
}

.card {
    background: #181b22;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    padding: 1.2rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: 0.25s ease;
}

.card:hover {
    transform: translateY(-6px);
    background: #222635;
}

.card img {
    width: 100%;
    border-radius: 12px;
    margin-bottom: 1rem;
}

.card h2 {
    font-size: 1.1rem;
    color: #5b7cfa;
}

.card h3 {
    font-size: 0.85rem;
    color: #9aa0b5;
    margin-bottom: 1rem;
}

.card button {
    background: #5b7cfa;
    border: none;
    color: white;
    padding: 0.6rem;
    border-radius: 10px;
    cursor: pointer;
    transition: 0.25s ease;
}

.card button:hover {
    background: #16db9a;
    transform: scale(1.05);
}


input {
    width: 100%;
    padding: 1rem;
    background: #222635;
    border: none;
    border-radius: 10px;
    color: #eaeaf0;
    margin: 1rem;
    font-size: larger;


}

label {
    display: none;
}

.searchBar {
    display: flex;
    width: 100%;
    justify-content: center;
}

.searchBar div {
    display: flex;
    align-items: center;
}

.searchBar div button {
    border-radius: 4rem;
    width: 45px;
    height: 45px;
}

input:focus {
    outline: 2px solid #5b7cfa;
}
</style>
