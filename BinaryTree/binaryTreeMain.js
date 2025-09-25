let binTree = new BinaryTree()

let buttons = document.querySelectorAll(".button")
let inputs = document.querySelectorAll(".insertInput")
let taskResult = document.getElementById('taskResult')
taskResult.innerHTML = "Add new Node!!!"

let binaryTreeCanvas = document.getElementById('binaryTreeCanvas')


for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", () => {
        if (!Number(inputs[i].value)) {
            alert("Please type number from 1 and higher")
            return null
        }

        let actionNode = null
        if (buttons[i].id === "insertButton") {
            actionNode = binTree.addLeaf(binTree, Number(inputs[i].value));

            taskResult.innerHTML = actionNode === null ? `Node with key ${inputs[i].value} already exists` : `Node ${inputs[i].value} is added!`
            deleteAllNodes()
            paintTree(binTree.root)
        } else if (buttons[i].id === "deleteButton") {
            actionNode = binTree.deleteNode(binTree.root, Number(inputs[i].value));
            taskResult.innerHTML = actionNode === null ? `Node ${inputs[i].value} isn't found!` : ` Node ${inputs[i].value} is deleted!`
            deleteAllNodes()
            paintTree(binTree.root)
        } else {
            actionNode = binTree.findLeaf(binTree.root, Number(inputs[i].value));
            taskResult.innerHTML = actionNode === null ? `Node ${inputs[i].value} isn't found!` : ` Node ${inputs[i].value} is found!`
        }
    })
}


function paintTree(root, x = null, y = 20, step = 300) {
    if (root === null) {
        return
    }

    if (x === null) {
        let containerWidth = binaryTreeCanvas.offsetWidth
        x = containerWidth / 2
    }

    if (step < 33) {
        step = 33
    }

    let newNode = document.createElement('div')
    newNode.className = "BinaryTreeNode"
    newNode.innerHTML = root.key

    newNode.style.left = `${x}px`
    newNode.style.top = `${y}px`

    binaryTreeCanvas.append(newNode)

    paintTree(root.left, x - step, y + 50, step / 3)
    paintTree(root.right, x + step, y + 50, step / 3)
}



function deleteAllNodes() {
    while (binaryTreeCanvas.childNodes.length) {
        binaryTreeCanvas.childNodes[0].remove()
    }

    // binaryTreeCanvas.childNodes.forEach(node => {
    //     node.remove()
    // });
}












