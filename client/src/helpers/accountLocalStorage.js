export const saveAccount = (account) => {
    try {
        localStorage.setItem('account', JSON.stringify(account));
    } catch (error) {
        console.error(error);
    }
};

export const getAccount = () => {
    try {
        const account = localStorage.getItem('account');
        return account ? JSON.parse(account) : null;
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const removeAccount = () => {
    try {
        localStorage.removeItem('account');
    } catch (error) {
        console.error(error);
    }
};