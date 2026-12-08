try {
const response = await fetch("./post.json")
if (response.ok === false){
    throw new Error (`Could not connect. Status: ${response.status}`)
}
const blog = await response.json();
console.log("status:", response.status, "ok:", response.ok);
console.log(blog)
console.log(blog[0].title)
console.log(blog.length)
} catch(error){
console.log(error)
}

console.log("still works")