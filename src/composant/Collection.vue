<template>

    <div v-if="this.data.length === 0">
        <h2>Votre collection est vide</h2>
    </div>

    <div class="cardHolder" v-else>
        <div class="card" v-for="(book, index) in this.data"
            :class="this.activeUser.collection[index].read ? 'lu' : ''">

            <h2>{{ book.volumeInfo.title }}</h2>
            <h3 v-for="auteur in book.volumeInfo.authors">Auteur : {{ auteur }}</h3>

            <img :src="book.volumeInfo.imageLinks.smallThumbnail" alt="" @click="seeDetail(book.id)">

            <Button @click="setRead(index)">Livre lu</Button>


            <button @click="removeFromList(index)">Supprimer de ma collection</button>
        </div>
    </div>


</template>

<script>
export default {
    inject: ['user', "isActive"],

    data() {
        return {
            activeUser: this.user.find(user => user.id === this.isActive),
            data: []
        }
    },

    methods: {
        async fetchDataFromAPI() {
            this.data = [];
            for (const id of this.activeUser.collection) {
                const idToFetch = (id[0].id)
                const apiUrl = `https://www.googleapis.com/books/v1/volumes/${idToFetch}`;

                const response = await fetch(apiUrl);
                if (!response.ok) throw new Error(response.status);

                const result = await response.json();
                result.read = false
                this.data.push(result);



            }

            console.log(this.data)
        },

        seeDetail(id) {
            this.$router.push({ name: "details", params: { id: id } })
        },

        removeFromList(index) {
            this.data.splice(index, 1)
            this.activeUser.collection.splice(index, 1)
            console.log(this.user)
        },

        setRead(index) {
            this.user.find(user => user.id === this.isActive).collection[index].read = !this.user.find(user => user.id === this.isActive).collection[index].read
        }


    },

    mounted() {
        this.fetchDataFromAPI()
    }



}
</script>

<style scoped>
.lu {
    color: #9aa0b5;
    transition: 0.25s ease;
}

.card.lu {
    color: #16db9a;
    font-weight: 600;
    background-color: #0c5e43;
}

h2 {
    color: #5b7cfa;
    text-align: center;
    margin-top: 30px;
}

.card {
    background-color: #181b22;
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


.cardHolder {
    width: 80%;
    margin: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    margin-top: 15px;
}

.cardHolder .card {
    display: flex;
    flex-direction: column;
    width: 25%;
    text-align: center;
    border: solid;
    border-radius: 2rem;
    justify-content: space-between;
    padding: 15px;
    margin: 15px;
}

.cardHolder .card img {
    width: 200px;
    margin-left: auto;
    margin-right: auto;
}
</style>
