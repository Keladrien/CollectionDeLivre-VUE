<template>

    <form @submit.prevent="handleSubmit">
        <fieldset>
            <div>
                <label for="firstName">Prénom</label>
                <input id="firstName" name="firstName" type="text" v-model="firstName">
            </div>
            <div>
                <label for="lastName">Nom</label>
                <input id="lastName" name="lastName" type="text" v-model="lastName">
            </div>
            <div>
                <label for="email">Courielle</label>
                <input id="email" name="email" type="email" v-model="email">
            </div>
            <div>
                <label for="password">Mot de passe</label>
                <input id="password" name="password" type="password" v-model="password">
            </div>
            <div><input class="submit" type="submit" value="Soumettre"></div>

            <p v-if="error">Courielle déjà enregister</p>

        </fieldset>

    </form>

</template>

<script>



export default {
    inject: ['user', "isActive"],

    data() {
        return {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            error: false,
            emailInUse: ""
        }

    },


    methods: {
        handleSubmit() {

            this.emailInUse = this.user.find(user => user.email === this.email)

            if (this.emailInUse && this.emailInUse.email === this.email) {
                return this.error = true
            } else {
                this.error = false
                this.user.push(
                    {
                        id: (this.user.length + 1),
                        firstName: this.firstName,
                        lastName: this.lastName,
                        email: this.email,
                        password: this.password,
                        collection: []
                    }
                )
                this.isActive = (this.user.length)
                this.$router.push({ path: "/" })

            }



        }
    }

}
</script>

<style scoped>
p {
    color: red;
}

form {
    max-width: 30%;
    width: 20%;
    margin: auto;
    margin-top: 30px;
}

form div {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
}

fieldset {
    background: #181b22;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    padding: 1.2rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: 0.25s ease;
}

label {
    color: white;
}

.submit {
    background: #5b7cfa;
    border: none;
    color: white;
    padding: 0.6rem;
    border-radius: 10px;
    cursor: pointer;
    transition: 0.25s ease;

}

.submit:hover {
    background: #16db9a;
    transform: scale(1.05);
}

input {
    background-color: lightgray;
    border-radius: 2rem;
    padding: 5px;
}
</style>