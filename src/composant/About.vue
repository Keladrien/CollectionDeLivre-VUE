<template>
    <div v-if="data && data.volumeInfo" class="containeur">

        <div class="infoOne" @click="console.log(data)">
            <img :src="data.volumeInfo.imageLinks?.smallThumbnail || 'https://via.placeholder.com/200'" alt="">

            <div>

                <h1>{{ data.volumeInfo.title }}</h1>
                <h2>Auteur :</h2>

                <ul v-if="data.volumeInfo.authors">
                    <li v-for="(aut, index) in data.volumeInfo.authors" :key="index">
                        {{ aut }}
                    </li>
                </ul>
                <p v-else>Aucun auteur identifier</p>
                <p v-if="data.volumeInfo.publishedDate">
                    Date de publication : {{ data.volumeInfo.publishedDate }}
                </p>

                <p v-if="data.volumeInfo.description">
                    {{ data.volumeInfo.description }}
                </p>

                <p v-if="data.volumeInfo.pageCount">
                    {{ data.volumeInfo.pageCount }} pages
                </p>

                <p v-if="data.volumeInfo.industryIdentifiers?.[1]">
                    ISBN_13 : {{ data.volumeInfo.industryIdentifiers[1].identifier }}
                </p>
                <p v-else>Aucun ISBN_13 Disponible</p>



            </div>
        </div>

    </div>




    <p v-else>Chargement...</p>
</template>


<script>
export default {

    data() {
        return {
            data: null
        }
    },

    methods: {
        async fetchDataFromAPI() {
            const id = this.$route.params.id
            const apiUrl = `https://www.googleapis.com/books/v1/volumes/${id}`;

            console.log(apiUrl)

            const response = await fetch(apiUrl)
            if (!response.ok) {
                throw new Error(response.status)
            }
            this.data = await response.json();



        },
    },

    mounted() {
        this.fetchDataFromAPI()

    }

}
</script>

<style scoped>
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

.containeur {
    max-width: 1100px;
    margin: auto;
    padding: 2rem;
}

.infoOne {
    background: #181b22;
    padding: 2rem;
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 2rem;
}

.infoOne img {
    width: 100%;
    border-radius: 12px;
}

.infoOne h1 {
    color: #5b7cfa;
    margin-bottom: 0.5rem;
}

.infoOne h2,
p {
    color: #9aa0b5;
    font-size: 0.95rem;
    margin-top: 1rem;
}

.infoOne ul {
    list-style: none;
    margin-top: 1rem;
}

.infoOne li {
    padding: 0.2rem 0;
    color: #c8ccda;
}
</style>
