const product = {
    id: 101,
    name: "Laptop",
    price: 450000,
    details: {
        brand: "HP",
        specifications: {
            RAM: "8GB",
            storage: "256GB SSD",
            processor: "Intel Core i5"
        }
    },
    inventory: {
        quantity: 15,
        warehouse: "Lagos"
    }
};

console.log(product.details.specifications.GPU?.INTEL)

function UserData({user}){
    return(
        <div>
            <h2>{user?.name ?? "Guest"}</h2>

            <p>Welcome {user.name}</p>

            <p>{user?.profile?.address?.city  ?? "City not found"}</p>
        </div>

    )
}


const user = {
    name: "Nnamdi",
    profile: {username: "nnamdi_ileh"},
    address: {city: "Jerusalem", street: "10, adigun street"},
}
console.log("Result")
console.log(user?.profile?.username?.firstname?.lastname)

if(result === "undefined"){
    console.log("The property you're looking does not exist")
}
