import * as THREE from 'three';
import { TEX } from './textures.js';

function std(name, params = {}, tile = 0, extra = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.0, ...params });
  m.name = name;
  m.userData = { tile: tile || undefined, ...extra };
  return m;
}

function phys(name, params = {}, tile = 0, extra = {}) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.4, metalness: 0.0, ...params });
  m.name = name;
  m.userData = { tile: tile || undefined, ...extra };
  return m;
}

export function createMaterials() {
  const M = {};

  // ---- Ground & roads -------------------------------------------------------
  M.asphalt = std('asphalt', { map: TEX.asphalt(), bumpMap: TEX.asphaltBump(), bumpScale: 0.09, roughness: 0.93 }, 7);
  M.asphalt.userData.baseRoughness = 0.93;
  M.asphaltWet = std('asphaltWet', { map: TEX.asphalt(), bumpMap: TEX.asphaltBump(), bumpScale: 0.06, roughness: 0.38, color: 0xb9c2cc }, 7);
  M.sidewalk = std('sidewalk', { map: TEX.sidewalk(), bumpMap: TEX.sidewalkBump(), bumpScale: 0.05, roughness: 0.9 }, 3.2);
  M.sidewalkBase = std('sidewalkBase', { map: TEX.sidewalk(), bumpMap: TEX.sidewalkBump(), bumpScale: 0.05, roughness: 0.92 }, 3.2);
  M.paving = std('paving', { map: TEX.paving(), roughness: 0.86 }, 3.2);
  M.pavingDark = std('pavingDark', { map: TEX.paving(), color: 0x9a958c, roughness: 0.88 }, 3.2);
  M.concrete = std('concrete', { map: TEX.concrete(), bumpMap: TEX.concreteBump(), bumpScale: 0.03, roughness: 0.9, color: 0xc4c0b8 }, 2.6);
  M.concreteDark = std('concreteDark', { map: TEX.concrete(), roughness: 0.9, color: 0x77746e }, 2.6);
  M.concreteLight = std('concreteLight', { map: TEX.concrete(), roughness: 0.88, color: 0xe4e1d8 }, 2.6);
  M.curb = std('curb', { map: TEX.concrete(), roughness: 0.9, color: 0xb9b5ac }, 1.2);
  M.grass = std('grass', { map: TEX.grass(), bumpMap: TEX.grassBump(), bumpScale: 0.06, roughness: 0.96 }, 4);
  M.grassDry = std('grassDry', { map: TEX.grass(), color: 0xd7c98f, roughness: 0.98 }, 4);
  M.sand = std('sand', { map: TEX.sand(), bumpMap: TEX.sandBump(), bumpScale: 0.05, roughness: 0.96 }, 3);
  M.soil = std('soil', { color: 0x4a3a2b, roughness: 1 }, 0);
  M.mulch = std('mulch', { map: TEX.sand(), color: 0x5a4535, roughness: 1 }, 1.2);

  M.metalPanel = std('metalPanel', { map: TEX.metalPanel(), roughness: 0.56, metalness: 0.42 }, 2.6);
  M.metalPanelBlue = std('metalPanelBlue', { map: TEX.metalPanel(), color: 0x6d93a8, roughness: 0.58, metalness: 0.38 }, 2.6);
  M.metalPanelRust = std('metalPanelRust', { map: TEX.metalPanel(), color: 0xa9795a, roughness: 0.82, metalness: 0.25 }, 2.6);
  M.containerRed = std('containerRed', { map: TEX.metalPanel(), color: 0xb24937, roughness: 0.72, metalness: 0.28 }, 2.6);
  M.containerBlue = std('containerBlue', { map: TEX.metalPanel(), color: 0x3f6983, roughness: 0.72, metalness: 0.28 }, 2.6);
  M.containerGreen = std('containerGreen', { map: TEX.metalPanel(), color: 0x52765c, roughness: 0.72, metalness: 0.28 }, 2.6);
  M.containerOchre = std('containerOchre', { map: TEX.metalPanel(), color: 0xb88a45, roughness: 0.72, metalness: 0.28 }, 2.6);

  M.paintWhite = std('paintWhite', { color: 0xd9d6cc, roughness: 0.86 }, 0);
  M.paintYellow = std('paintYellow', { color: 0xd2aa3c, roughness: 0.86 }, 0);
  M.paintFaded = std('paintFaded', { color: 0xa8a69f, roughness: 0.9, transparent: true, opacity: 0.72 }, 0);
  M.roadPatch = std('roadPatch', { color: 0x1d1f22, roughness: 0.96 }, 0);
  M.manhole = std('manhole', { color: 0x24262a, roughness: 0.7, metalness: 0.55 }, 0);

  // ---- Walls -----------------------------------------------------------------
  M.brick = std('brick', { map: TEX.brick(), bumpMap: TEX.brickBump(), bumpScale: 0.05, roughness: 0.94 }, 1.7);
  M.brickFaded = std('brickFaded', { map: TEX.brick(), bumpMap: TEX.brickBump(), bumpScale: 0.05, roughness: 0.95, color: 0xd6c5b5 }, 1.7);
  M.brickDark = std('brickDark', { map: TEX.brick(), bumpMap: TEX.brickBump(), bumpScale: 0.05, roughness: 0.95, color: 0x8e7668 }, 1.7);

  const plasterBase = () => ({ map: TEX.plaster(), bumpMap: TEX.plasterBump(), bumpScale: 0.025, roughness: 0.92 });
  M.plasterCream = std('plasterCream', { ...plasterBase(), color: 0xead6b4 }, 2.8);
  M.plasterWhite = std('plasterWhite', { ...plasterBase(), color: 0xf1eee5 }, 2.8);
  M.plasterYellow = std('plasterYellow', { ...plasterBase(), color: 0xe4bf72 }, 2.8);
  M.plasterBlue = std('plasterBlue', { ...plasterBase(), color: 0x8ea9b0 }, 2.8);
  M.plasterBlueGrey = std('plasterBlueGrey', { ...plasterBase(), color: 0x9aabb2 }, 2.8);
  M.plasterPink = std('plasterPink', { ...plasterBase(), color: 0xd4a294 }, 2.8);
  M.plasterGrey = std('plasterGrey', { ...plasterBase(), color: 0xb9b9b3 }, 2.8);
  M.plasterMint = std('plasterMint', { ...plasterBase(), color: 0x9fb9a4 }, 2.8);
  M.plasterAbandoned = std('plasterAbandoned', { ...plasterBase(), color: 0xb7aa93, roughness: 0.97 }, 2.8);
  M.plasterOchre = std('plasterOchre', { ...plasterBase(), color: 0xd9a366 }, 2.8);
  M.plasterCharcoal = std('plasterCharcoal', { ...plasterBase(), color: 0x464a50 }, 2.8);
  M.garageWall = std('garageWall', { ...plasterBase(), color: 0xcfc6b3, roughness: 0.95 }, 2.4);
  M.garageBrick = std('garageBrick', { map: TEX.brick(), bumpMap: TEX.brickBump(), bumpScale: 0.04, color: 0xcbb9a4, roughness: 0.95 }, 1.8);
  M.interiorWall = std('interiorWall', { color: 0xe7e0d2, roughness: 0.95 }, 0);
  M.interiorWallWarm = std('interiorWallWarm', { color: 0xd9c8ad, roughness: 0.95 }, 0);
  M.interiorWallAccent = std('interiorWallAccent', { color: 0x61766f, roughness: 0.93 }, 0);
  M.ceiling = std('ceiling', { color: 0xf0ece3, roughness: 0.96 }, 0);
  M.interiorTileFloor = std('interiorTileFloor', { map: TEX.interiorTile(), roughness: 0.72 }, 1.8);
  M.kitchenFloor = std('kitchenFloor', { map: TEX.kitchenTile(), roughness: 0.76 }, 1.8);
  M.bathFloor = std('bathFloor', { map: TEX.bathTile(), roughness: 0.62 }, 1.6);
  M.bathWall = std('bathWall', { map: TEX.bathTile(), roughness: 0.6 }, 1.5);
  M.bathTile = std('bathTile', { map: TEX.bathTile(), color: 0x9fc6d4, roughness: 0.35 }, 1.4);
  M.poolWater = phys('poolWater', { color: 0x1d9cb5, roughness: 0.07, metalness: 0.2, clearcoat: 1, envMapIntensity: 1.5, transparent: true, opacity: 0.86 }, 0);
  M.planter = std('planter', { map: TEX.concrete(), color: 0xcfc7b8, roughness: 0.85 }, 1.2);
  M.kitchenBacksplash = std('kitchenBacksplash', { map: TEX.kitchenTile(), roughness: 0.55 }, 1.2);
  M.floorWood = std('floorWood', { map: TEX.woodLight(), roughness: 0.68 }, 2.0);
  M.floorWoodDark = std('floorWoodDark', { map: TEX.wood(), roughness: 0.7 }, 2.0);

  // ---- Roofs & trim ----------------------------------------------------------
  M.roofTerra = std('roofTerra', { map: TEX.roofTerracotta(), roughness: 0.9 }, 2.2);
  M.roofSlate = std('roofSlate', { map: TEX.roofSlate(), roughness: 0.82 }, 2.2);
  M.roofTin = std('roofTin', { map: TEX.roofTin(), roughness: 0.72, metalness: 0.35 }, 2.2);
  M.roofFlat = std('roofFlat', { map: TEX.roofFlat(), roughness: 0.92 }, 4);
  M.flatRoofGravel = std('flatRoofGravel', { color: 0x6a6b6c, roughness: 0.98 }, 0);
  M.trimWhite = std('trimWhite', { color: 0xe9e5da, roughness: 0.8 }, 0);
  M.trimCream = std('trimCream', { color: 0xd8cfbb, roughness: 0.82 }, 0);
  M.trimDark = std('trimDark', { color: 0x2e2f33, roughness: 0.6, metalness: 0.35 }, 0);
  M.wood = std('wood', { map: TEX.wood(), roughness: 0.76 }, 1.6);
  M.woodDark = std('woodDark', { map: TEX.woodDark(), roughness: 0.74 }, 1.6);
  M.woodLight = std('woodLight', { map: TEX.woodLight(), roughness: 0.7 }, 1.6);
  M.doorRed = std('doorRed', { color: 0x7a2d22, roughness: 0.62 }, 0);
  M.doorGreen = std('doorGreen', { color: 0x2c4a3a, roughness: 0.64 }, 0);
  M.doorBlue = std('doorBlue', { color: 0x24455b, roughness: 0.62 }, 0);
  M.doorBrown = std('doorBrown', { map: TEX.woodDark(), color: 0x9a6d52, roughness: 0.68 }, 1.6);
  M.gateTeal = std('gateTeal', { color: 0x1f4d52, roughness: 0.55, metalness: 0.4 }, 0);
  M.gateBlack = std('gateBlack', { color: 0x18191c, roughness: 0.5, metalness: 0.55 }, 0);
  M.gateRust = std('gateRust', { color: 0x5e4032, roughness: 0.8, metalness: 0.3 }, 0);
  M.dirtyWhite = std('dirtyWhite', { color: 0xd4cfc2, roughness: 0.9 }, 0);
  M.boardWood = std('boardWood', { map: TEX.wood(), color: 0xa58c6e, roughness: 0.92 }, 1.4);

  // ---- Metals ---------------------------------------------------------------
  M.metalDark = std('metalDark', { color: 0x25282d, roughness: 0.42, metalness: 0.8 }, 0);
  M.metal = std('metal', { color: 0x8b9198, roughness: 0.38, metalness: 0.85 }, 0);
  M.steel = std('steel', { color: 0xb6bcc2, roughness: 0.3, metalness: 0.92 }, 0);
  M.chrome = std('chrome', { color: 0xd7dce0, roughness: 0.08, metalness: 1.0 }, 0);
  M.brass = std('brass', { color: 0xc29a4a, roughness: 0.25, metalness: 0.95 }, 0);
  M.copper = std('copper', { color: 0x9a5d3c, roughness: 0.4, metalness: 0.85 }, 0);
  M.rust = std('rust', { color: 0x6f3d26, roughness: 0.9, metalness: 0.25 }, 0);
  M.whiteMetal = std('whiteMetal', { color: 0xdadbd8, roughness: 0.5, metalness: 0.25 }, 0);
  M.redMetal = std('redMetal', { color: 0xa32e25, roughness: 0.48, metalness: 0.35 }, 0);
  M.blueMetal = std('blueMetal', { color: 0x27516f, roughness: 0.48, metalness: 0.35 }, 0);
  M.yellowMetal = std('yellowMetal', { color: 0xd3a42f, roughness: 0.5, metalness: 0.3 }, 0);
  M.gunMetal = std('gunMetal', { color: 0x1c1e22, roughness: 0.32, metalness: 0.85 }, 0);

  // ---- Glass & emissive windows ---------------------------------------------
  M.glassDark = phys('glassDark', { color: 0x132430, roughness: 0.08, metalness: 0.72, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.55 }, 0);
  M.glassBlue = phys('glassBlue', { color: 0x2e5368, roughness: 0.06, metalness: 0.78, clearcoat: 1, envMapIntensity: 1.7 }, 0);
  M.glassWarm = std('glassWarm', { color: 0x3b2f21, emissive: 0xffb75e, emissiveIntensity: 0.0, roughness: 0.18, metalness: 0.35 }, 0, { nightIntensity: 1.7, dayIntensity: 0.02, window: true });
  M.glassCool = std('glassCool', { color: 0x1f2c36, emissive: 0xbfdcff, emissiveIntensity: 0.0, roughness: 0.15, metalness: 0.4 }, 0, { nightIntensity: 1.1, dayIntensity: 0.0, window: true });
  M.shopGlow = std('shopGlow', { color: 0x2d2a24, emissive: 0xffc477, emissiveIntensity: 0.25, roughness: 0.25, metalness: 0.3 }, 0, { nightIntensity: 2.2, dayIntensity: 0.25, window: true });
  M.shopGlowCool = std('shopGlowCool', { color: 0x203038, emissive: 0xa9e2ff, emissiveIntensity: 0.2, roughness: 0.25, metalness: 0.3 }, 0, { nightIntensity: 1.9, dayIntensity: 0.2, window: true });
  M.carGlass = phys('carGlass', { color: 0x0d1820, roughness: 0.04, metalness: 0.65, clearcoat: 1, transparent: true, opacity: 0.62, envMapIntensity: 1.9 }, 0);
  M.showerGlass = phys('showerGlass', { color: 0xbfe0e8, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.26, clearcoat: 1, side: THREE.DoubleSide }, 0);

  // ---- Lights (emissive materials, intensity controls real lamps) -------------
  M.bulbWarm = std('bulbWarm', { color: 0xfff1cf, emissive: 0xffc677, emissiveIntensity: 0.4, roughness: 0.4 }, 0, { nightIntensity: 3.2, dayIntensity: 0.4, local: true });
  M.bulbWhite = std('bulbWhite', { color: 0xf5f7ff, emissive: 0xe4eeff, emissiveIntensity: 0.3, roughness: 0.4 }, 0, { nightIntensity: 2.6, dayIntensity: 0.25, local: true });
  M.bulbNeon = std('bulbNeon', { color: 0xff5fd2, emissive: 0xff39c6, emissiveIntensity: 1.6, roughness: 0.4 }, 0, { nightIntensity: 2.8, dayIntensity: 1.2 });
  M.neonCyan = std('neonCyan', { color: 0x7af3ff, emissive: 0x25d9ff, emissiveIntensity: 1.3, roughness: 0.4 }, 0, { nightIntensity: 2.6, dayIntensity: 0.9 });
  M.neonAmber = std('neonAmber', { color: 0xffc66e, emissive: 0xff9e2e, emissiveIntensity: 1.4, roughness: 0.4 }, 0, { nightIntensity: 2.8, dayIntensity: 1.0 });
  M.lampRed = std('lampRed', { color: 0xff4038, emissive: 0xff2018, emissiveIntensity: 1.8, roughness: 0.4 }, 0);
  M.lampGreen = std('lampGreen', { color: 0x58ff9a, emissive: 0x1fdd6a, emissiveIntensity: 1.8, roughness: 0.4 }, 0);
  M.lampAmber = std('lampAmber', { color: 0xffc857, emissive: 0xffa11f, emissiveIntensity: 1.8, roughness: 0.4 }, 0);
  M.lampOff = std('lampOff', { color: 0x2a2b2d, roughness: 0.5, metalness: 0.3 }, 0);
  M.headlight = std('headlight', { color: 0xfff4d8, emissive: 0xffe6ad, emissiveIntensity: 2.6, roughness: 0.2 }, 0, { noShadow: true });
  M.taillight = std('taillight', { color: 0xff3b2e, emissive: 0xff2218, emissiveIntensity: 2.0, roughness: 0.25 }, 0, { noShadow: true });
  M.torch = std('torch', { color: 0xffb347, emissive: 0xff991f, emissiveIntensity: 2.3, roughness: 0.6 }, 0, { noShadow: true });

  // ---- Nature ----------------------------------------------------------------
  M.trunk = std('trunk', { map: TEX.woodDark(), color: 0x8f7760, roughness: 0.96 }, 1.2);
  M.trunkPale = std('trunkPale', { map: TEX.woodDark(), color: 0xbfa98a, roughness: 0.96 }, 1.2);
  M.leaf1 = std('leaf1', { color: 0x355f2a, roughness: 0.92, flatShading: true }, 0);
  M.leaf2 = std('leaf2', { color: 0x4b7a36, roughness: 0.92, flatShading: true }, 0);
  M.leaf3 = std('leaf3', { color: 0x638d3f, roughness: 0.9, flatShading: true }, 0);
  M.leaf4 = std('leaf4', { color: 0x7d9e4f, roughness: 0.9, flatShading: true }, 0);
  M.leafAutumn = std('leafAutumn', { color: 0xb27a35, roughness: 0.92, flatShading: true }, 0);
  M.leafDry = std('leafDry', { color: 0x8a7840, roughness: 0.95, flatShading: true }, 0);
  M.palmLeaf = std('palmLeaf', { color: 0x4b7c3a, roughness: 0.86, side: THREE.DoubleSide, flatShading: true }, 0);
  M.palmTrunk = std('palmTrunk', { map: TEX.woodDark(), color: 0xc4a982, roughness: 0.95 }, 0.9);
  M.bush = std('bush', { color: 0x3f6a31, roughness: 0.95, flatShading: true }, 0);
  M.bushFlower = std('bushFlower', { color: 0x6e4d82, roughness: 0.92, flatShading: true }, 0);
  M.flowerRed = std('flowerRed', { color: 0xc63a3a, roughness: 0.8 }, 0);
  M.flowerYellow = std('flowerYellow', { color: 0xe7c447, roughness: 0.8 }, 0);
  M.flowerWhite = std('flowerWhite', { color: 0xf1ece1, roughness: 0.8 }, 0);
  M.flowerPink = std('flowerPink', { color: 0xdb7ea2, roughness: 0.8 }, 0);
  M.rock = std('rock', { color: 0x73706b, roughness: 0.98, flatShading: true }, 0);
  M.rockDark = std('rockDark', { color: 0x4e4b47, roughness: 0.98, flatShading: true }, 0);
  M.mountain = std('mountain', { color: 0x4f615c, roughness: 1, flatShading: true }, 0);
  M.mountainFar = std('mountainFar', { color: 0x6a7f7e, roughness: 1, flatShading: true }, 0);

  // ---- Street furniture ------------------------------------------------------
  M.rubber = std('rubber', { color: 0x111214, roughness: 0.92 }, 0);
  M.tire = std('tire', { color: 0x141517, roughness: 0.88 }, 0);
  M.plasticDark = std('plasticDark', { color: 0x1b1d20, roughness: 0.68 }, 0);
  M.plasticGreen = std('plasticGreen', { color: 0x2b5a45, roughness: 0.68 }, 0);
  M.paper = std('paper', { color: 0xe9e3d4, roughness: 0.9 }, 0);
  M.cardboard = std('cardboard', { color: 0xa9865f, roughness: 0.95 }, 0);
  M.awningRed = std('awningRed', { color: 0x8e2f2a, roughness: 0.88, side: THREE.DoubleSide }, 0);
  M.awningGreen = std('awningGreen', { color: 0x2e5d4a, roughness: 0.88, side: THREE.DoubleSide }, 0);
  M.awningCream = std('awningCream', { color: 0xd8c8a6, roughness: 0.88, side: THREE.DoubleSide }, 0);
  M.cone = std('cone', { color: 0xe26027, roughness: 0.7 }, 0);
  M.fenceChain = std('fenceChain', { color: 0x5d666c, roughness: 0.6, metalness: 0.5, transparent: true, opacity: 0.48, side: THREE.DoubleSide }, 0);

  // ---- Interiors / furniture -------------------------------------------------
  M.fabricBeige = std('fabricBeige', { map: TEX.fabric(), color: 0xc2ae93, roughness: 0.96 }, 1.2);
  M.fabricTeal = std('fabricTeal', { map: TEX.fabric(), color: 0x40676d, roughness: 0.96 }, 1.2);
  M.fabricMustard = std('fabricMustard', { map: TEX.fabric(), color: 0xc1903e, roughness: 0.96 }, 1.2);
  M.fabricMaroon = std('fabricMaroon', { map: TEX.fabric(), color: 0x733335, roughness: 0.96 }, 1.2);
  M.fabricNavy = std('fabricNavy', { map: TEX.fabric(), color: 0x2d3e5e, roughness: 0.96 }, 1.2);
  M.fabricCream = std('fabricCream', { map: TEX.fabric(), color: 0xd8cdb8, roughness: 0.96 }, 1.2);
  M.fabricGrey = std('fabricGrey', { map: TEX.fabric(), color: 0x7c8084, roughness: 0.96 }, 1.2);
  M.bedSheet = std('bedSheet', { map: TEX.fabric(), color: 0xd9d2c4, roughness: 0.97 }, 1.4);
  M.bedBlanket = std('bedBlanket', { map: TEX.fabric(), color: 0x40566e, roughness: 0.97 }, 1.4);
  M.pillow = std('pillow', { map: TEX.fabric(), color: 0xf0e9dc, roughness: 0.98 }, 1.2);
  M.towel = std('towel', { map: TEX.fabric(), color: 0xc8745b, roughness: 0.98 }, 1.0);
  M.rug = std('rug', { map: TEX.rug(), roughness: 0.98 }, 0);
  M.fridgeWhite = std('fridgeWhite', { color: 0xd9dbd8, roughness: 0.32, metalness: 0.35 }, 0);
  M.cabinet = std('cabinet', { color: 0x8b6a4b, roughness: 0.62 }, 0);
  M.cabinetSage = std('cabinetSage', { color: 0x6f8270, roughness: 0.64 }, 0);
  M.counterTop = std('counterTop', { color: 0x2f2d2b, roughness: 0.3, metalness: 0.1 }, 0);
  M.counterTopLight = std('counterTopLight', { color: 0xcfc8b8, roughness: 0.38 }, 0);
  M.ceramic = std('ceramic', { color: 0xf1efe8, roughness: 0.2, metalness: 0.0 }, 0);
  M.ceramicBlue = std('ceramicBlue', { color: 0x4d7e96, roughness: 0.24 }, 0);
  M.tvBlack = std('tvBlack', { color: 0x0a0c0f, roughness: 0.12, metalness: 0.6 }, 0);
  M.tvScreen = std('tvScreen', { color: 0x0b1520, emissive: 0x2f6e9e, emissiveIntensity: 0.25, roughness: 0.15, metalness: 0.4 }, 0, { nightIntensity: 0.75, dayIntensity: 0.25, local: true });
  M.goldFrame = std('goldFrame', { color: 0x9a7a3c, roughness: 0.4, metalness: 0.7 }, 0);
  M.mirror = phys('mirror', { color: 0xaebcc4, roughness: 0.03, metalness: 1.0, envMapIntensity: 1.8 }, 0);
  M.plantPot = std('plantPot', { color: 0x8c5a43, roughness: 0.85 }, 0);
  M.plantPotWhite = std('plantPotWhite', { color: 0xd9d4c9, roughness: 0.7 }, 0);
  M.chalkboard = std('chalkboard', { color: 0x1c2523, roughness: 0.9 }, 0);
  M.coffeeMachine = std('coffeeMachine', { color: 0x8a8e92, roughness: 0.25, metalness: 0.8 }, 0);

  return M;
}

export function applyTimeToMaterials(materials, nightFactor, rainFactor = 0) {
  for (const key of Object.keys(materials)) {
    const m = materials[key];
    const ud = m.userData;
    if (!ud) continue;
    if (ud.nightIntensity !== undefined) {
      if (key === 'bulbNeon' || key === 'neonCyan' || key === 'neonAmber') {
        // neon signs stay readable day and night
        m.emissiveIntensity = ud.dayIntensity + (ud.nightIntensity - ud.dayIntensity) * nightFactor;
      } else if (ud.local) {
        // interior lamps don't need to dim fully during the day
        m.emissiveIntensity = ud.dayIntensity + (ud.nightIntensity - ud.dayIntensity) * Math.max(nightFactor, 0.35);
      } else {
        m.emissiveIntensity = ud.dayIntensity + (ud.nightIntensity - ud.dayIntensity) * nightFactor;
      }
    }
  }
  // wet roads catch reflections during rain
  materials.asphalt.roughness = 0.93 - 0.58 * rainFactor;
  materials.asphalt.color.setScalar(1 - 0.18 * rainFactor);
  materials.sidewalk.roughness = 0.9 - 0.45 * rainFactor;
  materials.paving.roughness = 0.86 - 0.42 * rainFactor;
}
