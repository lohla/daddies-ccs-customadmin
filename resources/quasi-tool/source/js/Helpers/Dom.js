'use strict';

export const DomHelper = {

    /**
     * Replace nodes with another DOM-element
     * @param {Array<HTMLElement>} nodes
     * @param {HTMLElement} element
     */
    replaceNodes (nodes, element) {
        for (let i = 0, length = nodes.length; i < length; i++) {
            nodes[i].parentNode.replaceChild(element, nodes[i]);
        }
    },

    /**
     * Clean all node children
     * @param {HTMLElement} node
     */
    cleanNode (node) {
        while (node.firstChild) {
            node.removeChild(node.firstChild);
        }
    },

    /**
     * Clean node and append DOM-element as a child
     * @param {Array<HTMLElement>} nodes
     * @param {HTMLElement} child
     */
    cleanAppend (node, child) {
        this.cleanNode(node);
        node.appendChild(child);
    },

    /**
     * Remove nodes from DOM
     * @param {Array<HTMLElement>} nodes
     */
    removeNodesFromDom (nodes) {
        if (nodes.length) {
            for (let node of nodes) {
                node.remove();
            }
        }
    }
};
