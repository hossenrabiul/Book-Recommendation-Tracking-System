const signUp = async (payload) =>{
    console.log(payload)
}

const signIn = async (email, password) =>{
    console.log(email, password)
}
export const authServices = {
    signUp,
    signIn,
}