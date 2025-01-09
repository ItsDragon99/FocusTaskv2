export default function checkAuth(){
    return function(to, from, next){
        if(to.meta.requiresAuth && !localStorage.getItem('token')){
            next('/login')
        } else {
            next()
        }
    }
}