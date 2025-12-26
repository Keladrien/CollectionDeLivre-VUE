<template>

    <form @submit.prevent="handleConnect">
        <fieldset>
            <div>
                <label for="email">Courielle</label>
                <input id="email" name="email" type="email" v-model="emailToConnect" :class="error">
            </div>
            <div>
                <label for="password">Mot de passe</label>
                <input id="password" name="password" type="password" v-model="passwordToConnect" :class="error">
            </div>
            <div><input class="submit" type="submit" value="Soumettre"></div>

            <p :class="errorMsg">Mot de passe ou Courielle Invalide</p>


        </fieldset>

    </form>
</template>


<script>



export default {
    inject: ['user', "isActive"],

    data() {
        return {
            emailToConnect: "",
            passwordToConnect: "",
            error: "",
            errorMsg: "errorMsg"
        }
    },

    methods: {

        handleConnect() {

            console.log(this.user)

            if (this.emailToConnect === "" || this.passwordToConnect === "") {
                this.error = "error"
                this.errorMsg = ""
                console.log("error1")
            } else if ((this.user.find(user => user.password === this.passwordToConnect)) === undefined || (this.user.find(user => user.email === this.emailToConnect)) === undefined) {
                this.error = "error"
                this.errorMsg = ""
                console.log("error2")
            }
            else if ((this.user.find(user => user.email === this.emailToConnect).password) !== this.passwordToConnect) {
                this.error = "error"
                this.errorMsg = ""
                console.log("error3")
            } else if ((this.user.find(user => user.email === this.emailToConnect).password) == this.passwordToConnect) {
                console.log("connexion reussi")
                this.isActive = this.user.find(user => user.email === this.emailToConnect).id
                this.$router.push({ path: "/" })
            }



        }
    }

}
</script>



<style scoped>
.error {
    border-color: red;
}

.errorMsg {
    display: none;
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

p {
    color: rgb(136, 0, 0);
    text-align: center
}
</style>