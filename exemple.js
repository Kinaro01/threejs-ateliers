import * as THREE from 'three';
import { prepareScene } from './scene.js';
const { scene, camera, renderer } = prepareScene();
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: '#fdb228' });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
renderer.render(scene, camera);
const button = document.createElement('button');
button.textContent = 'Tourner le cube';
document.body.append(button);
button.addEventListener('click', () => {
cube.rotation.y += Math.PI / 6;
renderer.render(scene, camera);
});