export interface Credentials{
    username:string;
    password:string;
}

export function getCredentials(roleInput:string):Credentials{
    const role = roleInput.trim();

    switch (role){
        case "StandardUser":
            return{
                username:process.env.STANDARD_USERNAME ?? "",
                password:process.env.STANDARD_PASSWORD ?? "",
            };

            default:
                throw new Error(`Unknown roles: ${roleInput}`);
    }
}