const re = /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>]{8,}$/

const expr = re.test("fuck")

if (!expr) {
    console.log("passed")
}