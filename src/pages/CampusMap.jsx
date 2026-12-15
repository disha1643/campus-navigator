import React, { useState, useMemo, useRef } from 'react';
import './CampusMap.css';

// ============================================================================
// 1. DEPARTMENT COLOR PALETTE & FLOOR CONSTANTS
// ============================================================================
const DEPT_COLORS = {
  ADMIN:   { fill: '#1e6bb8', text: '#ffffff', label: 'Administration & Common Area' },
  ARCH:    { fill: '#2e7d32', text: '#ffffff', label: 'Architecture Assistantship' },
  COMP:    { fill: '#e51c24', text: '#ffffff', label: 'Computer Engineering' },
  EC:      { fill: '#9c6635', text: '#ffffff', label: 'Electronics & Communication' },
  IT:      { fill: '#f5b81c', text: '#111827', label: 'Information Technology' },
  ELEC:    { fill: '#0d47a1', text: '#ffffff', label: 'Electrical Engineering' },
  TEXTILE: { fill: '#5e4b73', text: '#ffffff', label: 'Textile Design' },
  LIBRARY: { fill: '#262626', text: '#ffffff', label: 'Library' },
  COMMON:  { fill: '#f8fafc', text: '#1e293b', label: 'Common Facility / Utility' },
  OLIVE:   { fill: '#6b8e23', text: '#ffffff', label: 'Academic Classroom' }
};

const FLOOR_NAMES = {
  ground: 'Ground Floor',
  first: 'First Floor',
  second: 'Second Floor'
};

const FLOOR_ORDER = { ground: 0, first: 1, second: 2 };

// ============================================================================
// 2. COMPLETE ROOM & FACILITY DATASET (ALL 3 FLOORS — EXACT DETAILS)
// ============================================================================
const ROOMS_DATA = [
  // ==================== GROUND FLOOR ====================
  { id: 'GF_YOU_ARE_HERE', floor: 'ground', code: 'START PIN', name: 'YOU ARE HERE (Entrance Foyer Junction)', dept: 'ADMIN', x: 545, y: 785, w: 48, h: 48, door: [569, 845], isPin: true, navigable: true },

  // Bottom Horizontal Wing (North side of Passage)
  { id: 'GF_A002', floor: 'ground', code: 'A 002', name: 'TRAINING AND PLACEMENT OFFICE', dept: 'ADMIN', x: 245, y: 755, w: 82, h: 78, door: [286, 845], navigable: true },
  { id: 'GF_ADMIN_OFF', floor: 'ground', code: 'OFFICE', name: 'ADMIN OFFICER', dept: 'ADMIN', x: 329, y: 755, w: 46, h: 38, door: [352, 845], navigable: true },
  { id: 'GF_CASHIER', floor: 'ground', code: 'OFFICE', name: 'CASHIER', dept: 'ADMIN', x: 377, y: 755, w: 44, h: 38, door: [399, 845], navigable: true },
  { id: 'GF_ACCOUNTS', floor: 'ground', code: 'OFFICE', name: 'ACCOUNTS', dept: 'ADMIN', x: 423, y: 755, w: 46, h: 38, door: [446, 845], navigable: true },
  { id: 'GF_A003', floor: 'ground', code: 'A 003', name: 'ADMIN DEPT A 003', dept: 'ADMIN', x: 329, y: 795, w: 92, h: 38, door: [375, 845], navigable: true },
  { id: 'GF_A004', floor: 'ground', code: 'A 004', name: 'ADMINISTRATION A 004', dept: 'ADMIN', x: 423, y: 795, w: 46, h: 38, door: [446, 845], navigable: true },
  { id: 'GF_A005', floor: 'ground', code: 'A 005', name: 'E.C.I.A.', dept: 'ADMIN', x: 471, y: 755, w: 56, h: 78, door: [499, 845], navigable: true },

  // Bottom Horizontal Wing (South side of Passage, West of Foyer)
  { id: 'GF_A001', floor: 'ground', code: 'A 001', name: 'GTU OFFICE / EXAM CONTROL ROOM', dept: 'ADMIN', x: 245, y: 857, w: 88, h: 74, door: [289, 845], navigable: true },
  { id: 'GF_PRINCIPAL', floor: 'ground', code: 'OFFICE', name: "PRINCIPAL'S OFFICE", dept: 'ADMIN', x: 335, y: 857, w: 58, h: 74, door: [364, 845], navigable: true },
  { id: 'GF_A001A', floor: 'ground', code: 'A 001A', name: 'SERVER ROOM', dept: 'ADMIN', x: 395, y: 857, w: 54, h: 74, door: [422, 845], navigable: true },
  { id: 'GF_FOYER', floor: 'ground', code: 'FOYER', name: 'ENTRANCE FOYER', dept: 'COMMON', x: 451, y: 857, w: 98, h: 74, door: [500, 845], navigable: true },
  { id: 'GF_STAIRS_MAIN', floor: 'ground', code: 'STAIRS', name: 'MAIN STAIRCASE', dept: 'COMMON', x: 551, y: 857, w: 42, h: 74, door: [572, 845], isStair: 'MAIN', navigable: true },
  { id: 'GF_GENTS_1', floor: 'ground', code: 'WC', name: 'GENTS TOILET', dept: 'COMMON', x: 595, y: 785, w: 34, h: 48, door: [612, 845], navigable: true },
  { id: 'GF_LADIES_1', floor: 'ground', code: 'WC', name: 'LADIES TOILET', dept: 'COMMON', x: 631, y: 785, w: 34, h: 48, door: [648, 845], navigable: true },
  { id: 'GF_AMENITIES', floor: 'ground', code: 'COMMON', name: 'AMENITIES', dept: 'COMMON', x: 595, y: 857, w: 70, h: 74, door: [630, 845], navigable: true },

  // Bottom Horizontal Wing (East of Foyer)
  { id: 'GF_A008', floor: 'ground', code: 'A 008', name: 'CLASS ROOM', dept: 'ELEC', x: 675, y: 775, w: 84, h: 58, door: [717, 845], navigable: true },
  { id: 'GF_A009', floor: 'ground', code: 'A 009', name: 'CLASS ROOM', dept: 'TEXTILE', x: 761, y: 775, w: 84, h: 58, door: [803, 845], navigable: true },
  { id: 'GF_A011', floor: 'ground', code: 'A 011', name: 'CLASS ROOM', dept: 'ARCH', x: 675, y: 857, w: 84, h: 74, door: [717, 845], navigable: true },
  { id: 'GF_A010', floor: 'ground', code: 'A 010', name: 'CLASS ROOM', dept: 'OLIVE', x: 761, y: 857, w: 84, h: 74, door: [803, 845], navigable: true },

  // Vertical North Wing (Ground Floor — South to North)
  { id: 'GF_VIVEKANAND', floor: 'ground', code: 'HALL', name: 'VIVEKANAND HALL', dept: 'ADMIN', x: 668, y: 695, w: 132, h: 74, door: [656, 732], navigable: true },
  { id: 'GF_CANTEEN', floor: 'ground', code: 'CAFE', name: 'CANTEEN', dept: 'COMMON', x: 802, y: 695, w: 43, h: 74, door: [656, 732], navigable: true },
  { id: 'GF_SEATING', floor: 'ground', code: 'OPEN', name: 'SEATING AREA', dept: 'COMMON', x: 847, y: 695, w: 28, h: 74, door: [656, 732], navigable: true },

  { id: 'GF_SARDAR_PATEL', floor: 'ground', code: 'HALL', name: 'SARDAR PATEL HALL', dept: 'ADMIN', x: 668, y: 575, w: 96, h: 116, door: [656, 630], navigable: true },
  { id: 'GF_LANGUAGE_LAB', floor: 'ground', code: 'LAB', name: 'LANGUAGE LAB', dept: 'ADMIN', x: 766, y: 595, w: 79, h: 96, door: [656, 630], navigable: true },
  { id: 'GF_ACPDC', floor: 'ground', code: 'CENTER', name: 'ACPDC / MYSY', dept: 'ADMIN', x: 766, y: 551, w: 79, h: 42, door: [656, 570], navigable: true },
  { id: 'GF_STORE_OFFICE', floor: 'ground', code: 'OFFICE', name: 'STORE OFFICE', dept: 'ADMIN', x: 668, y: 551, w: 96, h: 22, door: [656, 562], navigable: true },

  // Mid-Wing Staircase & Differently Abled Toilet
  { id: 'GF_STAIRS_MID', floor: 'ground', code: 'STAIRS', name: 'MID-WING STAIRCASE', dept: 'COMMON', x: 735, y: 517, w: 48, h: 32, door: [656, 533], isStair: 'MID', navigable: true },
  { id: 'GF_TOILET_DA', floor: 'ground', code: 'WC', name: 'TOILET (DIFFERENTLY ABLED PERSON)', dept: 'COMMON', x: 785, y: 505, w: 60, h: 44, door: [656, 527], navigable: true },

  // Textile Design Dept (Ground Floor North Wing)
  { id: 'GF_B003', floor: 'ground', code: 'B 003', name: 'TEXTILE DEP. STAFF ROOM', dept: 'TEXTILE', x: 668, y: 455, w: 66, h: 48, door: [656, 479], navigable: true },
  { id: 'GF_B003A', floor: 'ground', code: 'B 003 A', name: 'DARK ROOM', dept: 'TEXTILE', x: 736, y: 455, w: 47, h: 48, door: [656, 479], navigable: true },
  { id: 'GF_B004', floor: 'ground', code: 'B 004', name: 'CLASS ROOM', dept: 'TEXTILE', x: 668, y: 405, w: 115, h: 48, door: [656, 429], navigable: true },
  { id: 'GF_B005A', floor: 'ground', code: 'B 005A', name: 'FASHION DESIGN LAB', dept: 'TEXTILE', x: 668, y: 345, w: 66, h: 58, door: [656, 374], navigable: true },
  { id: 'GF_B005B', floor: 'ground', code: 'B 005B', name: 'PRINTING LAB', dept: 'TEXTILE', x: 736, y: 355, w: 47, h: 48, door: [656, 374], navigable: true },
  { id: 'GF_B005C', floor: 'ground', code: 'B 005C', name: 'DYEING LAB', dept: 'TEXTILE', x: 785, y: 355, w: 60, h: 148, door: [656, 429], navigable: true },
  { id: 'GF_B006A', floor: 'ground', code: 'B 006A', name: 'TESTING LAB', dept: 'TEXTILE', x: 668, y: 311, w: 78, h: 32, door: [656, 327], navigable: true },
  { id: 'GF_B006B', floor: 'ground', code: 'B 006B', name: 'COMPUTER LAB', dept: 'TEXTILE', x: 748, y: 311, w: 97, h: 42, door: [656, 327], navigable: true },

  // Electrical Engineering Dept (Ground Floor North Wing Top)
  { id: 'GF_B007', floor: 'ground', code: 'B 007', name: 'ELEC. DEP. HOD', dept: 'ELEC', x: 668, y: 277, w: 78, h: 32, door: [656, 293], navigable: true },
  { id: 'GF_B008', floor: 'ground', code: 'B 008', name: 'COMPUTER LAB', dept: 'ELEC', x: 748, y: 267, w: 97, h: 42, door: [656, 288], navigable: true },
  { id: 'GF_B010', floor: 'ground', code: 'B 010', name: 'BASIC ELEC. LAB', dept: 'ELEC', x: 668, y: 227, w: 78, h: 48, door: [656, 251], navigable: true },
  { id: 'GF_B009', floor: 'ground', code: 'B 009', name: 'ELECTRICAL DEPT. STAFF ROOM', dept: 'ELEC', x: 748, y: 227, w: 97, h: 38, door: [656, 246], navigable: true },
  { id: 'GF_B011', floor: 'ground', code: 'B 011', name: 'ELECTRICAL MACHINE LAB', dept: 'ELEC', x: 668, y: 175, w: 177, h: 50, door: [656, 200], navigable: true },

  // ==================== FIRST FLOOR ====================
  { id: 'FF_A103', floor: 'first', code: 'A 103', name: 'CENTRAL LIBRARY', dept: 'LIBRARY', x: 245, y: 755, w: 112, h: 176, door: [365, 845], navigable: true },
  { id: 'FF_OPEN_SPACE', floor: 'first', code: 'OPEN', name: 'OPEN SPACE', dept: 'COMMON', x: 359, y: 755, w: 88, h: 78, door: [403, 845], navigable: true },
  { id: 'FF_A102', floor: 'first', code: 'A 102', name: 'LIBRARY (REFERENCE SECTION)', dept: 'LIBRARY', x: 359, y: 857, w: 66, h: 74, door: [392, 845], navigable: true },
  { id: 'FF_A101', floor: 'first', code: 'A 101', name: 'TINKERING LAB', dept: 'ADMIN', x: 427, y: 857, w: 64, h: 74, door: [459, 845], navigable: true },
  { id: 'FF_A104', floor: 'first', code: 'A 104', name: 'CLASS ROOM', dept: 'IT', x: 449, y: 755, w: 98, h: 78, door: [498, 845], navigable: true },
  { id: 'FF_STAIRS_MAIN', floor: 'first', code: 'STAIRS', name: 'MAIN STAIRCASE', dept: 'COMMON', x: 549, y: 857, w: 44, h: 74, door: [571, 845], isStair: 'MAIN', navigable: true },
  { id: 'FF_GENTS_1', floor: 'first', code: 'WC', name: 'GENTS TOILET', dept: 'COMMON', x: 551, y: 785, w: 36, h: 48, door: [569, 845], navigable: true },
  { id: 'FF_LADIES_1', floor: 'first', code: 'WC', name: 'LADIES TOILET', dept: 'COMMON', x: 589, y: 785, w: 36, h: 48, door: [607, 845], navigable: true },

  // IT Department (First Floor East Horizontal Wing)
  { id: 'FF_A105', floor: 'first', code: 'A 105', name: 'PROGRAMMING LAB', dept: 'IT', x: 675, y: 765, w: 84, h: 68, door: [717, 845], navigable: true },
  { id: 'FF_A106', floor: 'first', code: 'A 106', name: 'DATABASE LAB', dept: 'IT', x: 761, y: 765, w: 84, h: 68, door: [803, 845], navigable: true },
  { id: 'FF_A107', floor: 'first', code: 'A 107', name: 'PROJECT LAB', dept: 'IT', x: 675, y: 857, w: 84, h: 74, door: [717, 845], navigable: true },
  { id: 'FF_A108', floor: 'first', code: 'A 108', name: 'IT DEP. STAFF ROOM', dept: 'IT', x: 761, y: 857, w: 84, h: 74, door: [803, 845], navigable: true },

  // Computer Engineering Dept (First Floor Vertical Wing Lower)
  { id: 'FF_B114', floor: 'first', code: 'B 114', name: 'COMP. DEP. HOD', dept: 'COMP', x: 668, y: 692, w: 46, h: 60, door: [656, 722], navigable: true },
  { id: 'FF_B113', floor: 'first', code: 'B 113', name: 'COMP. DEPARTMENT STAFF ROOM', dept: 'COMP', x: 716, y: 680, w: 129, h: 72, door: [656, 710], navigable: true },
  { id: 'FF_STAIRS_MID', floor: 'first', code: 'STAIRS', name: 'MID-WING STAIRCASE', dept: 'COMMON', x: 635, y: 650, w: 44, h: 36, door: [656, 668], isStair: 'MID', navigable: true },
  { id: 'FF_B112', floor: 'first', code: 'B 112', name: 'COMPUTER MAINTENANCE LAB', dept: 'COMP', x: 668, y: 622, w: 177, h: 56, door: [656, 650], navigable: true },
  { id: 'FF_B111', floor: 'first', code: 'B 111', name: 'ADVANCE PROGRAMMING LAB-2', dept: 'COMP', x: 668, y: 564, w: 177, h: 56, door: [656, 592], navigable: true },
  { id: 'FF_B110', floor: 'first', code: 'B 110', name: 'COMPUTER NETWORK LAB', dept: 'COMP', x: 668, y: 506, w: 177, h: 56, door: [656, 534], navigable: true },

  // Upper-Mid Utilities (First Floor)
  { id: 'FF_STAIRS_NORTH', floor: 'first', code: 'STAIRS', name: 'NORTH WING STAIRCASE', dept: 'COMMON', x: 745, y: 478, w: 100, h: 26, door: [656, 491], isStair: 'NORTH', navigable: true },
  { id: 'FF_WATER_1', floor: 'first', code: 'WATER', name: 'DRINKING WATER AREA', dept: 'COMMON', x: 715, y: 448, w: 68, h: 28, door: [656, 462], navigable: true },
  { id: 'FF_LADIES_2', floor: 'first', code: 'WC', name: 'LADIES TOILET', dept: 'COMMON', x: 785, y: 442, w: 60, h: 17, door: [656, 450], navigable: true },
  { id: 'FF_GENTS_2', floor: 'first', code: 'WC', name: 'GENTS TOILET', dept: 'COMMON', x: 785, y: 460, w: 60, h: 17, door: [656, 468], navigable: true },

  // Electronics & Communication Dept (First Floor North Wing Upper + 10 Faculty Cabins)
  { id: 'FF_B107', floor: 'first', code: 'B 107', name: 'EC DEP. HOD', dept: 'EC', x: 668, y: 442, w: 45, h: 52, door: [656, 468], navigable: true },
  { id: 'FF_B106', floor: 'first', code: 'B 106', name: 'COMPUTER LAB', dept: 'EC', x: 668, y: 392, w: 132, h: 48, door: [656, 416], hasCabins: true, navigable: true },
  { id: 'FF_B105', floor: 'first', code: 'B 105', name: 'PROJECT LAB', dept: 'EC', x: 668, y: 342, w: 132, h: 48, door: [656, 366], hasCabins: true, navigable: true },
  { id: 'FF_B104', floor: 'first', code: 'B 104', name: 'DIGITAL ELECTRONICS & EMBEDDED SYSTEM LAB', dept: 'EC', x: 668, y: 292, w: 132, h: 48, door: [656, 316], hasCabins: true, navigable: true },
  { id: 'FF_B103', floor: 'first', code: 'B 103', name: 'COMPUTER LAB', dept: 'EC', x: 668, y: 242, w: 132, h: 48, door: [656, 266], hasCabins: true, navigable: true },
  { id: 'FF_B102A', floor: 'first', code: 'B 102A', name: 'COMMUNICATION LAB', dept: 'EC', x: 668, y: 198, w: 58, h: 42, door: [656, 219], navigable: true },
  { id: 'FF_B102B', floor: 'first', code: 'B 102B', name: 'ELECTRONIC DEVICES & MEASUREMENT / INDUSTRIAL ELEC. LAB', dept: 'EC', x: 728, y: 198, w: 72, h: 42, door: [656, 219], hasCabins: true, navigable: true },
  { id: 'FF_B101A', floor: 'first', code: 'B 101A', name: 'PHYSICS LAB', dept: 'ADMIN', x: 668, y: 154, w: 58, h: 42, door: [656, 175], navigable: true },
  { id: 'FF_B101B', floor: 'first', code: 'B 101B', name: 'BASIC ELECTRONICS LAB / APPLIED ELECTRONICS', dept: 'EC', x: 728, y: 154, w: 72, h: 42, door: [656, 175], hasCabins: true, navigable: true },

  // ==================== SECOND FLOOR ====================
  { id: 'SF_A204_205', floor: 'second', code: 'A 204, A 205', name: 'COMPUTER LAB', dept: 'COMP', x: 245, y: 765, w: 138, h: 68, door: [314, 845], navigable: true },
  { id: 'SF_A206', floor: 'second', code: 'A 206', name: 'CLASS ROOM', dept: 'COMP', x: 451, y: 765, w: 96, h: 68, door: [499, 845], navigable: true },
  { id: 'SF_A203', floor: 'second', code: 'A 203', name: 'CLASS ROOM', dept: 'IT', x: 245, y: 857, w: 98, h: 74, door: [294, 845], navigable: true },
  { id: 'SF_A202', floor: 'second', code: 'A 202', name: 'CLASS ROOM', dept: 'COMP', x: 345, y: 857, w: 98, h: 74, door: [394, 845], navigable: true },
  { id: 'SF_A201', floor: 'second', code: 'A 201', name: 'CLASS ROOM', dept: 'COMP', x: 445, y: 857, w: 98, h: 74, door: [494, 845], navigable: true },
  { id: 'SF_STAIRS_MAIN', floor: 'second', code: 'STAIRS', name: 'MAIN STAIRCASE', dept: 'COMMON', x: 545, y: 857, w: 46, h: 74, door: [568, 845], isStair: 'MAIN', navigable: true },
  { id: 'SF_GENTS_1', floor: 'second', code: 'WC', name: 'GENTS TOILET', dept: 'COMMON', x: 551, y: 785, w: 36, h: 48, door: [569, 845], navigable: true },
  { id: 'SF_LADIES_1', floor: 'second', code: 'WC', name: 'LADIES TOILET', dept: 'COMMON', x: 589, y: 785, w: 36, h: 48, door: [607, 845], navigable: true },

  // Architecture Assistantship Dept (Second Floor East Horizontal + Lower Vertical Wing)
  { id: 'SF_A210', floor: 'second', code: 'A 210', name: 'ARCH. DEP. HOD', dept: 'ARCH', x: 675, y: 765, w: 48, h: 68, door: [699, 845], navigable: true },
  { id: 'SF_A211', floor: 'second', code: 'A 211', name: 'COMPUTER LAB', dept: 'ARCH', x: 725, y: 765, w: 120, h: 68, door: [785, 845], navigable: true },
  { id: 'SF_A214', floor: 'second', code: 'A 214', name: 'CLASS ROOM', dept: 'ARCH', x: 675, y: 857, w: 84, h: 74, door: [717, 845], navigable: true },
  { id: 'SF_A212', floor: 'second', code: 'A 212', name: 'ARCH. DEP. STAFF ROOM', dept: 'ARCH', x: 761, y: 857, w: 84, h: 74, door: [803, 845], navigable: true },

  { id: 'SF_A211A', floor: 'second', code: 'A 211A', name: 'STORE ROOM', dept: 'ARCH', x: 795, y: 725, w: 50, h: 38, door: [656, 744], navigable: true },
  { id: 'SF_B211', floor: 'second', code: 'B 211', name: 'DESIGN STUDIO', dept: 'ARCH', x: 668, y: 645, w: 177, h: 78, door: [656, 684], navigable: true },
  { id: 'SF_STAIRS_MID', floor: 'second', code: 'STAIRS', name: 'MID-WING STAIRCASE', dept: 'COMMON', x: 635, y: 615, w: 44, h: 34, door: [656, 632], isStair: 'MID', navigable: true },
  { id: 'SF_B210', floor: 'second', code: 'B 210', name: 'DESIGN STUDIO', dept: 'ARCH', x: 668, y: 565, w: 177, h: 78, door: [656, 604], navigable: true },
  { id: 'SF_B209', floor: 'second', code: 'B 209', name: 'DESIGN STUDIO', dept: 'ARCH', x: 668, y: 485, w: 177, h: 78, door: [656, 524], navigable: true },

  // Upper-Mid Utilities (Second Floor)
  { id: 'SF_STAIRS_NORTH', floor: 'second', code: 'STAIRS', name: 'NORTH WING STAIRCASE', dept: 'COMMON', x: 745, y: 455, w: 100, h: 28, door: [656, 469], isStair: 'NORTH', navigable: true },
  { id: 'SF_SPORTS', floor: 'second', code: 'SPORTS', name: 'SPORTS ROOM', dept: 'ADMIN', x: 668, y: 415, w: 48, h: 66, door: [656, 448], navigable: true },
  { id: 'SF_WATER_2', floor: 'second', code: 'WATER', name: 'DRINK WATER AREA', dept: 'COMMON', x: 718, y: 420, w: 65, h: 33, door: [656, 436], navigable: true },
  { id: 'SF_LADIES_2', floor: 'second', code: 'WC', name: 'LADIES TOILET', dept: 'COMMON', x: 785, y: 415, w: 60, h: 19, door: [656, 424], navigable: true },
  { id: 'SF_GENTS_2', floor: 'second', code: 'WC', name: 'GENTS TOILET', dept: 'COMMON', x: 785, y: 435, w: 60, h: 19, door: [656, 444], navigable: true },

  // Upper Classrooms (Computer & EC Dept on Second Floor + 6 Faculty Cabins)
  { id: 'SF_B206', floor: 'second', code: 'B 206', name: 'CLASS ROOM', dept: 'COMP', x: 668, y: 363, w: 132, h: 50, door: [656, 388], hasCabins: true, navigable: true },
  { id: 'SF_B205', floor: 'second', code: 'B 205', name: 'CLASS ROOM', dept: 'COMP', x: 668, y: 311, w: 132, h: 50, door: [656, 336], hasCabins: true, navigable: true },
  { id: 'SF_B204', floor: 'second', code: 'B 204', name: 'CLASS ROOM', dept: 'COMP', x: 668, y: 259, w: 132, h: 50, door: [656, 284], hasCabins: true, navigable: true },
  { id: 'SF_B203', floor: 'second', code: 'B 203', name: 'CLASS ROOM', dept: 'EC', x: 668, y: 207, w: 132, h: 50, door: [656, 232], hasCabins: true, navigable: true },
  { id: 'SF_B202', floor: 'second', code: 'B 202', name: 'CLASS ROOM', dept: 'EC', x: 668, y: 155, w: 132, h: 50, door: [656, 180], hasCabins: true, navigable: true },
  { id: 'SF_B201', floor: 'second', code: 'B 201', name: 'CLASS ROOM', dept: 'EC', x: 668, y: 103, w: 132, h: 50, door: [656, 128], hasCabins: true, navigable: true }
];

// Fire Extinguisher & Drinking Water Safety Markers
const SAFETY_MARKERS = {
  ground: [
    { type: 'CO2', x: 545, y: 842 },
    { type: 'ABC', x: 664, y: 842 },
    { type: 'CO2', x: 664, y: 692 },
    { type: 'ABC', x: 664, y: 548 },
    { type: 'CO2', x: 664, y: 308 },
    { type: 'ABC', x: 664, y: 222 }
  ],
  first: [
    { type: 'CO2', x: 545, y: 842 },
    { type: 'ABC', x: 664, y: 842 },
    { type: 'CO2', x: 664, y: 682 },
    { type: 'ABC', x: 664, y: 502 },
    { type: 'CO2', x: 664, y: 438 },
    { type: 'ABC', x: 664, y: 288 },
    { type: 'WATER', x: 745, y: 462 }
  ],
  second: [
    { type: 'CO2', x: 545, y: 842 },
    { type: 'ABC', x: 664, y: 842 },
    { type: 'CO2', x: 664, y: 642 },
    { type: 'ABC', x: 664, y: 478 },
    { type: 'CO2', x: 664, y: 412 },
    { type: 'ABC', x: 664, y: 255 },
    { type: 'WATER', x: 745, y: 436 }
  ]
};

// ============================================================================
// 3. GRAPH-BASED L-SHAPE CORRIDOR PATHFINDING HELPERS
// ============================================================================
function computeFloorCorridorPath(ptA, ptB) {
  const H_Y = 845; // Horizontal A-Wing Passage Spine
  const V_X = 656; // Vertical B-Wing Passage Spine

  const isAHoriz = Math.abs(ptA[1] - H_Y) < 10;
  const isBHoriz = Math.abs(ptB[1] - H_Y) < 10;
  const pts = [ptA];

  if (isAHoriz && isBHoriz) {
    pts.push([ptB[0], H_Y]);
  } else if (!isAHoriz && !isBHoriz) {
    pts.push([V_X, ptB[1]]);
  } else if (isAHoriz && !isBHoriz) {
    pts.push([V_X, H_Y]);
    pts.push([V_X, ptB[1]]);
  } else {
    pts.push([V_X, H_Y]);
    pts.push([ptB[0], H_Y]);
  }
  return pts;
}

function getBestStairPair(startRoom, destRoom) {
  const stairPairs = [
    {
      key: 'MAIN',
      label: 'Main Foyer Staircase',
      ground: ROOMS_DATA.find(r => r.id === 'GF_STAIRS_MAIN'),
      first: ROOMS_DATA.find(r => r.id === 'FF_STAIRS_MAIN'),
      second: ROOMS_DATA.find(r => r.id === 'SF_STAIRS_MAIN')
    },
    {
      key: 'MID',
      label: 'Mid-Wing B-Block Staircase',
      ground: ROOMS_DATA.find(r => r.id === 'GF_STAIRS_MID'),
      first: ROOMS_DATA.find(r => r.id === 'FF_STAIRS_MID'),
      second: ROOMS_DATA.find(r => r.id === 'SF_STAIRS_MID')
    }
  ];

  let best = stairPairs[0];
  let bestDist = Infinity;

  for (const pair of stairPairs) {
    const s1 = pair[startRoom.floor];
    const s2 = pair[destRoom.floor];
    const d1 = Math.abs(startRoom.door[0] - s1.door[0]) + Math.abs(startRoom.door[1] - s1.door[1]);
    const d2 = Math.abs(destRoom.door[0] - s2.door[0]) + Math.abs(destRoom.door[1] - s2.door[1]);
    if (d1 + d2 < bestDist) {
      bestDist = d1 + d2;
      best = pair;
    }
  }
  return best;
}

function calculateRoute(startId, destId) {
  const start = ROOMS_DATA.find(r => r.id === startId) || ROOMS_DATA[0];
  const dest = ROOMS_DATA.find(r => r.id === destId) || ROOMS_DATA[1];

  if (start.id === dest.id) {
    return {
      start,
      dest,
      isSameFloor: true,
      segments: { [start.floor]: [[start.x + start.w / 2, start.y + start.h / 2]] },
      steps: [{ floor: start.floor, text: `You are already at ${start.code} — ${start.name}.`, icon: '📍' }]
    };
  }

  const startCenter = [start.x + start.w / 2, start.y + start.h / 2];
  const destCenter = [dest.x + dest.w / 2, dest.y + dest.h / 2];

  if (start.floor === dest.floor) {
    const corridorPts = computeFloorCorridorPath(start.door, dest.door);
    const fullPts = [startCenter, ...corridorPts, destCenter];
    const turnsCorner = fullPts.some(p => p[0] === 656 && p[1] === 845);
    const startsInHoriz = Math.abs(start.door[1] - 845) < 10;

    const steps = [
      { floor: start.floor, text: `Start at ${start.code} (${start.name}) on ${FLOOR_NAMES[start.floor]}.`, icon: '🔴' },
      turnsCorner
        ? {
            floor: start.floor,
            text: startsInHoriz
              ? 'Walk East along the A-Wing main passage to the L-junction corner, then turn Left (North) into B-Wing.'
              : 'Walk South along the B-Wing passage to the L-junction corner, then turn Right (West) into A-Wing.',
            icon: startsInHoriz ? '↪️' : '↩️'
          }
        : {
            floor: start.floor,
            text: `Walk straight along the ${FLOOR_NAMES[start.floor]} passage following the green arrow indicators.`,
            icon: '➡️'
          },
      { floor: dest.floor, text: `Arrive at ${dest.code} — ${dest.name} (${DEPT_COLORS[dest.dept].label}).`, icon: '🏁' }
    ];

    return { start, dest, isSameFloor: true, segments: { [start.floor]: fullPts }, steps };
  }

  const stairPair = getBestStairPair(start, dest);
  const startStair = stairPair[start.floor];
  const destStair = stairPair[dest.floor];

  const leg1Pts = [
    startCenter,
    ...computeFloorCorridorPath(start.door, startStair.door),
    [startStair.x + startStair.w / 2, startStair.y + startStair.h / 2]
  ];
  const leg2Pts = [
    [destStair.x + destStair.w / 2, destStair.y + destStair.h / 2],
    ...computeFloorCorridorPath(destStair.door, dest.door),
    destCenter
  ];

  const goingUp = FLOOR_ORDER[dest.floor] > FLOOR_ORDER[start.floor];
  const steps = [
    { floor: start.floor, text: `Start at ${start.code} (${start.name}) on ${FLOOR_NAMES[start.floor]}.`, icon: '🔴' },
    { floor: start.floor, text: `Exit into the passage and follow the animated arrows toward ${stairPair.label}.`, icon: '➡️' },
    {
      floor: dest.floor,
      text: `${goingUp ? 'Go UP' : 'Go DOWN'} via ${stairPair.label} from ${FLOOR_NAMES[start.floor]} to ${FLOOR_NAMES[dest.floor]}.`,
      icon: goingUp ? '🔼' : '🔽',
      highlight: true
    },
    { floor: dest.floor, text: `Step onto ${FLOOR_NAMES[dest.floor]} corridor and follow the green arrows to ${dest.code}.`, icon: '➡️' },
    { floor: dest.floor, text: `Arrive at Destination: ${dest.code} — ${dest.name} (${DEPT_COLORS[dest.dept].label}).`, icon: '🏁' }
  ];

  return {
    start,
    dest,
    isSameFloor: false,
    stairPair,
    segments: { [start.floor]: leg1Pts, [dest.floor]: leg2Pts },
    steps
  };
}

function formatRoomLabels(room) {
  const skipCodeTags = ['OFFICE', 'LAB', 'HALL', 'WC', 'OPEN', 'CAFE', 'CENTER', 'COMMON', 'WATER', 'SPORTS'];
  const showCode = room.code && !skipCodeTags.includes(room.code);
  const maxChars = Math.max(8, Math.floor(room.w / 4.8));
  const words = room.name.split(' ');
  const wrapped = [];
  let current = '';

  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) wrapped.push(current);
      current = w;
    }
  }
  if (current) wrapped.push(current);
  return (showCode ? [room.code, ...wrapped] : wrapped).slice(0, 4);
}

// ============================================================================
// 4. FLOOR SVG SUB-COMPONENT (RENDERS EXACT ROOMS, GROUNDS & ROUTE ARROWS)
// ============================================================================
function FloorPlanSVG({ floorKey, routeData, startId, destId, inspectedId, onRoomClick, onHoverRoom, onLeaveRoom }) {
  const rooms = useMemo(() => ROOMS_DATA.filter(r => r.floor === floorKey), [floorKey]);
  const markers = SAFETY_MARKERS[floorKey] || [];
  const routePts = routeData.segments[floorKey] || null;
  const viewBox = floorKey === 'ground' ? '40 15 1020 1155' : '195 75 725 910';
  const topY = floorKey === 'second' ? 98 : floorKey === 'first' ? 148 : 170;

  return (
    <svg viewBox={viewBox} className="w-full h-full max-h-[82vh] select-none">
      <defs>
        <marker
          id={`route-arrow-${floorKey}`}
          viewBox="0 0 12 12"
          refX="7"
          refY="6"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 11 6 L 1 11 L 3.5 6 Z" fill="#10b981" stroke="#064e3b" strokeWidth="0.8" />
        </marker>
        <pattern id="stair-hatch" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#f1f5f9" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" strokeWidth="1.5" />
        </pattern>
        <filter id="building-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* CAMPUS SURROUNDINGS (GROUND FLOOR ONLY) */}
      {floorKey === 'ground' && (
        <g>
          <rect x="125" y="30" width="845" height="1045" rx="18" fill="#E8DFF8" stroke="#94a3b8" strokeWidth="3" />
          <rect x="155" y="55" width="385" height="92" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <text x="347" y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
            PROPOSED NEW ACADEMIC BUILDING
          </text>

          <circle cx="172" cy="44" r="11" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
          <text x="172" y="43" textAnchor="middle" fontSize="4.8" fontWeight="700" fill="#1e293b">WATER</text>
          <text x="172" y="48" textAnchor="middle" fontSize="4.8" fontWeight="700" fill="#1e293b">TANK</text>

          <rect x="650" y="48" width="125" height="78" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          <text x="725" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">NEW</text>
          <text x="725" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">HOSTEL</text>
          <text x="725" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">MESS</text>
          <rect x="655" y="138" width="46" height="22" fill="#f8fafc" stroke="#64748b" strokeWidth="1" />
          <text x="678" y="152" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">UGWT</text>
          <rect x="745" y="135" width="52" height="20" fill="#f8fafc" stroke="#64748b" strokeWidth="1" />
          <text x="771" y="148" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">UGWT</text>

          {/* Warden House & New Hostel */}
          <g transform="translate(185, 178)">
            <rect x="0" y="0" width="375" height="122" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
            <line x1="0" y1="60" x2="235" y2="60" stroke="#64748b" strokeWidth="1.2" />
            <line x1="235" y1="0" x2="235" y2="122" stroke="#64748b" strokeWidth="1.2" />
            <line x1="285" y1="0" x2="285" y2="55" stroke="#64748b" strokeWidth="1.2" />
            <line x1="325" y1="0" x2="325" y2="55" stroke="#64748b" strokeWidth="1.2" />
            <line x1="285" y1="75" x2="375" y2="75" stroke="#64748b" strokeWidth="1.2" />
            <text x="115" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">WARDEN HOUSE</text>
            <text x="115" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">HALL</text>
            <text x="305" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">NEW HOSTEL</text>
            <text x="305" y="25" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#475569">HOSTEL</text>
            <text x="305" y="34" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#475569">RECREATION</text>
            <text x="350" y="25" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">HOSTEL</text>
            <text x="350" y="35" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">LIBRARY</text>
            <text x="330" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">STORE</text>
          </g>

          {/* Stage, Pump Room, Garden & Play Ground */}
          <rect x="245" y="308" width="225" height="58" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
          <text x="357" y="341" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">STAGE</text>
          <rect x="472" y="318" width="68" height="48" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
          <text x="506" y="340" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">PUMP</text>
          <text x="506" y="350" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">ROOM</text>

          <rect x="225" y="368" width="335" height="252" fill="#EDE7F8" stroke="#64748b" strokeWidth="1.5" />
          <text x="392" y="498" textAnchor="middle" fontSize="16" fontWeight="800" fill="#475569" letterSpacing="2">GARDEN</text>
          <text x="392" y="688" textAnchor="middle" fontSize="16" fontWeight="800" fill="#334155" letterSpacing="1.5">PLAY GROUND</text>

          {/* Parking, Entry, Security, Bus Stop & Roads */}
          <rect x="128" y="395" width="38" height="215" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="149" y="502" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569" transform="rotate(-90 149 502)">PARKING</text>

          <rect x="450" y="932" width="100" height="36" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <text x="500" y="962" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">ENTRANCE PORCH</text>
          <text x="725" y="968" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">STUDENT PARKING</text>

          <rect x="155" y="1028" width="215" height="42" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="262" y="1044" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">PARKING</text>

          <rect x="555" y="1032" width="95" height="38" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <text x="602" y="1055" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">SECURITY</text>

          <rect x="720" y="1028" width="215" height="42" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="827" y="1044" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">VISITORS PARKING</text>

          <rect x="468" y="1045" width="64" height="32" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
          <text x="500" y="1060" textAnchor="middle" fontSize="9" fontWeight="800" fill="#dc2626">MAIN</text>
          <text x="500" y="1070" textAnchor="middle" fontSize="9" fontWeight="800" fill="#dc2626">ENTRY</text>

          <rect x="725" y="1076" width="105" height="14" fill="#1d4ed8" />
          <text x="777" y="1086" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">BUS STOP</text>

          <rect x="55" y="1092" width="985" height="62" fill="#8060C5" stroke="#4B3285" strokeWidth="1.5" />
          <text x="545" y="1113" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">12.0 M WIDE ROAD</text>
          <text x="545" y="1138" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff" letterSpacing="1.5">NAVDI BANDAR ROAD</text>
          <text x="225" y="1132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fef3c7">← TO NAVDI OWARO</text>
          <text x="865" y="1132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fef3c7">TO ATHWA GATE →</text>

          <rect x="55" y="925" width="64" height="54" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <text x="87" y="950" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e293b">TIRUPATI</text>
          <text x="87" y="962" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e293b">PLAZA</text>

          <rect x="976" y="925" width="64" height="54" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <text x="1008" y="950" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e293b">JOLLY</text>
          <text x="1008" y="962" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e293b">PLAZA</text>
        </g>
      )}

      {/* L-SHAPED BUILDING FOOTPRINT & CORRIDOR LABELS */}
      <g filter="url(#building-shadow)">
        <polygon
          points={`238,748 628,748 628,${topY} 852,${topY} 852,938 238,938`}
          fill="#ffffff"
          stroke="#334155"
          strokeWidth="2.5"
        />
      </g>
      <text x="415" y="849" textAnchor="middle" fontSize="9" fontWeight="800" fill="#64748b" letterSpacing="6">
        P A S S A G E
      </text>
      <text x="745" y="849" textAnchor="middle" fontSize="9" fontWeight="800" fill="#64748b" letterSpacing="5">
        P A S S A G E
      </text>
      <text x="648" y="455" textAnchor="middle" fontSize="9" fontWeight="800" fill="#64748b" letterSpacing="6" transform="rotate(-90 648 455)">
        P A S S A G E
      </text>

      {/* INTERACTIVE ROOMS */}
      {rooms.map(room => {
        const style = DEPT_COLORS[room.dept] || DEPT_COLORS.COMMON;
        const isStart = room.id === startId;
        const isDest = room.id === destId;
        const isSelected = room.id === inspectedId;
        const cx = room.x + room.w / 2;
        const cy = room.y + room.h / 2;

        if (room.isPin) {
          return (
            <g
              key={room.id}
              className="cursor-pointer transition-opacity hover:opacity-90"
              onClick={() => onRoomClick(room.id)}
              onMouseMove={e => onHoverRoom(e, room)}
              onMouseLeave={onLeaveRoom}
            >
              <rect
                x={room.x}
                y={room.y}
                width={room.w}
                height={room.h}
                rx="8"
                fill="#fef2f2"
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              <g className="animate-pulse">
                <path
                  d={`M ${cx} ${room.y + 38} C ${cx - 14} ${room.y + 22}, ${cx - 15} ${room.y + 6}, ${cx} ${room.y + 6} C ${cx + 15} ${room.y + 6}, ${cx + 14} ${room.y + 22}, ${cx} ${room.y + 38} Z`}
                  fill="#dc2626"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle cx={cx} cy={room.y + 17} r="6.5" fill="#ffffff" />
                <text x={cx} y={room.y + 16} textAnchor="middle" fontSize="3.4" fontWeight="900" fill="#dc2626">YOU</text>
                <text x={cx} y={room.y + 20} textAnchor="middle" fontSize="3.2" fontWeight="900" fill="#dc2626">HERE</text>
              </g>
            </g>
          );
        }

        const fillVal = room.isStair ? 'url(#stair-hatch)' : style.fill;
        const textVal = room.isStair ? '#0f172a' : style.text;
        const lines = formatRoomLabels(room);
        const baseFontSize = room.w < 50 ? 5.6 : room.h < 34 ? 6.2 : 7.4;
        const lineHeight = baseFontSize + 1.8;
        const startTextY = cy - ((lines.length - 1) * lineHeight) / 2 + 2.5;
        const strokeColor = isStart ? '#ef4444' : isDest ? '#10b981' : isSelected ? '#38bdf8' : '#1e293b';
        const strokeWidth = isStart || isDest || isSelected ? 3.2 : 1.2;

        return (
          <g
            key={room.id}
            className="cursor-pointer hover:brightness-110 transition"
            onClick={() => onRoomClick(room.id)}
            onMouseMove={e => onHoverRoom(e, room)}
            onMouseLeave={onLeaveRoom}
          >
            <rect
              x={room.x}
              y={room.y}
              width={room.w}
              height={room.h}
              rx="2"
              fill={fillVal}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />

            {room.hasCabins && (
              <g>
                <rect x={room.x + room.w} y={room.y} width={45} height={room.h / 2} fill={fillVal} stroke="#1e293b" strokeWidth="1" />
                <text x={room.x + room.w + 22.5} y={room.y + room.h / 4 + 2} textAnchor="middle" fontSize="4.8" fontWeight="700" fill={textVal}>
                  FACULTY CABIN
                </text>
                <rect x={room.x + room.w} y={room.y + room.h / 2} width={45} height={room.h / 2} fill={fillVal} stroke="#1e293b" strokeWidth="1" />
                <text x={room.x + room.w + 22.5} y={room.y + (room.h * 3) / 4 + 2} textAnchor="middle" fontSize="4.8" fontWeight="700" fill={textVal}>
                  FACULTY CABIN
                </text>
              </g>
            )}

            {lines.map((line, idx) => (
              <text
                key={idx}
                x={cx}
                y={startTextY + idx * lineHeight}
                textAnchor="middle"
                fontSize={idx === 0 ? baseFontSize + 0.5 : baseFontSize}
                fontWeight={idx === 0 ? '800' : '700'}
                fill={textVal}
              >
                {line}
              </text>
            ))}

            {isStart && (
              <g>
                <rect x={cx - 18} y={room.y + 2} width="36" height="10" rx="5" fill="#dc2626" stroke="#ffffff" strokeWidth="1" />
                <text x={cx} y={room.y + 9} textAnchor="middle" fontSize="5.5" fontWeight="900" fill="#ffffff">START</text>
              </g>
            )}
            {isDest && (
              <g>
                <rect x={cx - 22} y={room.y + 2} width="44" height="10" rx="5" fill="#059669" stroke="#ffffff" strokeWidth="1" />
                <text x={cx} y={room.y + 9} textAnchor="middle" fontSize="5.5" fontWeight="900" fill="#ffffff">TARGET</text>
              </g>
            )}
          </g>
        );
      })}

      {/* SAFETY MARKERS (ABC FIRE, CO2 FIRE, DRINKING WATER) */}
      {markers.map((m, i) => {
        if (m.type === 'ABC') {
          return <polygon key={i} points={`${m.x},${m.y - 5} ${m.x - 4.5},${m.y + 4} ${m.x + 4.5},${m.y + 4}`} fill="#dc2626" stroke="#ffffff" strokeWidth="0.8" />;
        }
        if (m.type === 'CO2') {
          return <circle key={i} cx={m.x} cy={m.y} r="4.2" fill="#dc2626" stroke="#ffffff" strokeWidth="0.8" />;
        }
        return <rect key={i} x={m.x - 4} y={m.y - 4} width="8" height="8" rx="1.5" fill="#1d4ed8" stroke="#ffffff" strokeWidth="0.8" />;
      })}

      {/* ANIMATED INDOOR CORRIDOR ROUTE & DIRECTIONAL ARROWS */}
      {routePts && routePts.length > 1 && (
        <g>
          <polyline
            points={routePts.map(p => `${p[0]},${p[1]}`).join(' ')}
            fill="none"
            stroke="#ffffff"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />
          <polyline
            points={routePts.map(p => `${p[0]},${p[1]}`).join(' ')}
            fill="none"
            stroke="#10b981"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="12 6"
            style={{ animation: 'gpDashFlow 0.85s linear infinite' }}
            markerEnd={`url(#route-arrow-${floorKey})`}
          />

          {/* Intermediate Directional Chevron Badges */}
          {routePts.slice(0, -1).map((pt, idx) => {
            const [x1, y1] = pt;
            const [x2, y2] = routePts[idx + 1];
            const segLen = Math.hypot(x2 - x1, y2 - y1);
            if (segLen <= 70) return null;
            const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
            const stepsCount = Math.floor(segLen / 75);

            return Array.from({ length: stepsCount }).map((_, sIdx) => {
              const t = (sIdx + 1) / (stepsCount + 1);
              const mx = x1 + (x2 - x1) * t;
              const my = y1 + (y2 - y1) * t;
              return (
                <g key={`${idx}-${sIdx}`} transform={`translate(${mx}, ${my}) rotate(${angle})`}>
                  <circle cx="0" cy="0" r="6.5" fill="#065f46" stroke="#ffffff" strokeWidth="1.2" />
                  <path d="M -2.5 -3 L 3 0 L -2.5 3" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              );
            });
          })}

          <circle cx={routePts[0][0]} cy={routePts[0][1]} r="7" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          <circle cx={routePts[routePts.length - 1][0]} cy={routePts[routePts.length - 1][1]} r="8" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// 5. MAIN EXPORTED REACT COMPONENT (CampusMap / App)
// ============================================================================
export default function CampusMap() {
  const [viewMode, setViewMode] = useState('ground'); // 'ground' | 'first' | 'second' | '3d'
  const [startId, setStartId] = useState('GF_YOU_ARE_HERE');
  const [destId, setDestId] = useState('FF_B110');
  const [inspectedId, setInspectedId] = useState('FF_B110');
  const [searchQuery, setSearchQuery] = useState('');
  const [isoSpread, setIsoSpread] = useState(165);
  const [tooltip, setTooltip] = useState(null);

  // Pan & Zoom state
  const [transform, setTransform] = useState({ scale: 1, x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const dragOriginRef = useRef({ x: 0, y: 0 });

  const routeData = useMemo(() => calculateRoute(startId, destId), [startId, destId]);
  const inspectedRoom = useMemo(() => ROOMS_DATA.find(r => r.id === inspectedId) || ROOMS_DATA[0], [inspectedId]);

  const groupedRooms = useMemo(() => ({
    ground: ROOMS_DATA.filter(r => r.navigable && r.floor === 'ground'),
    first: ROOMS_DATA.filter(r => r.navigable && r.floor === 'first'),
    second: ROOMS_DATA.filter(r => r.navigable && r.floor === 'second')
  }), []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ROOMS_DATA.filter(
      r =>
        r.navigable &&
        (r.code.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          DEPT_COLORS[r.dept].label.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [searchQuery]);

  const handleRoomClick = roomId => {
    setInspectedId(roomId);
    setDestId(roomId);
  };

  const resetRoute = () => {
    setStartId('GF_YOU_ARE_HERE');
    setDestId('FF_B110');
    setInspectedId('FF_B110');
    setViewMode('ground');
    setTransform({ scale: 1, x: 0, y: 0 });
  };

  const swapRoute = () => {
    setStartId(destId);
    setDestId(startId);
  };

  const handleWheel = e => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setTransform(prev => ({
      ...prev,
      scale: Math.min(3.5, Math.max(0.6, prev.scale * factor))
    }));
  };

  const handleMouseDown = e => {
    isDraggingRef.current = true;
    dragOriginRef.current = { x: e.clientX - transform.x, y: e.clientY - transform.y };
  };

  const handleMouseMove = e => {
    if (!isDraggingRef.current) return;
    setTransform(prev => ({
      ...prev,
      x: e.clientX - dragOriginRef.current.x,
      y: e.clientY - dragOriginRef.current.y
    }));
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const floorTitles = {
    ground: 'GROUND FLOOR — L-SHAPED ACADEMIC BLOCK & CAMPUS GROUNDS',
    first: 'FIRST FLOOR — CENTRAL LIBRARY, IT, COMPUTER & EC DEPARTMENTS',
    second: 'SECOND FLOOR — ARCHITECTURE STUDIOS, COMPUTER & EC CLASSROOMS',
    '3d': '3D STACKED L-SHAPE VIEW — ALL THREE FLOORS COMBINED'
  };

  return (
    <div className="campus-map-page min-h-screen flex flex-col bg-[#F7F4FC] text-slate-900 font-sans">
      {/* Keyframes for animated corridor navigation arrows */}
      <style>{`
        @keyframes gpDashFlow {
          to { stroke-dashoffset: -36; }
        }
      `}</style>

      {/* TOP HEADER */}
      <header className="bg-slate-900 text-white shadow-lg border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-[1600px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8060C5] to-[#4B3285] flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-lg font-extrabold tracking-tight">GOVERNMENT POLYTECHNIC, SURAT</h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  REACT INDOOR NAV
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Navdi Bandar Road, Surat • L-Shaped Academic Complex (Ground, 1st & 2nd Floor)
              </p>
            </div>
          </div>

          {/* FLOOR & 3D VIEW SWITCHER */}
          <div className="flex items-center gap-1.5 bg-slate-800/90 p-1 rounded-xl border border-slate-700 overflow-x-auto">
            {(['ground', 'first', 'second']).map(fl => (
              <button
                key={fl}
                onClick={() => {
                  setViewMode(fl);
                  setTransform({ scale: 1, x: 0, y: 0 });
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                  viewMode === fl ? 'bg-[#8060C5] text-white shadow' : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                {FLOOR_NAMES[fl]}
              </button>
            ))}
            <div className="w-px h-5 bg-slate-700 mx-0.5" />
            <button
              onClick={() => {
                setViewMode('3d');
                setTransform({ scale: 1, x: 0, y: 0 });
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                viewMode === '3d' ? 'bg-[#8060C5] text-white shadow' : 'text-amber-300 hover:bg-slate-700'
              }`}
            >
              <span>3D Stacked L-Shape</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row gap-4 p-3 sm:p-4">
        {/* LEFT SIDEBAR: ROUTE PLANNER & TURN-BY-TURN DIRECTIONS */}
        <aside className="w-full lg:w-[380px] shrink-0 flex flex-col gap-3">
          {/* ROUTE SELECTOR CARD */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                Indoor Route Navigator
              </h2>
              <button onClick={resetRoute} className="text-xs font-semibold text-[#6C4BAF] hover:underline">
                Reset Pin
              </button>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                  🔴 Start Location (Current Position)
                </label>
                <select
                  value={startId}
                  onChange={e => {
                    setStartId(e.target.value);
                    const rm = ROOMS_DATA.find(r => r.id === e.target.value);
                    if (rm && viewMode !== '3d') setViewMode(rm.floor);
                  }}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#9B7BE0]"
                >
                  {(['ground', 'first', 'second']).map(fl => (
                    <optgroup key={fl} label={`━━ ${FLOOR_NAMES[fl].toUpperCase()} ━━`}>
                      {groupedRooms[fl].map(r => (
                        <option key={r.id} value={r.id}>
                          {r.isPin ? `📍 ${r.name}` : `[${r.code}] ${r.name}`}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] text-slate-400">Click any room on map to navigate</span>
                <button
                  onClick={swapRoute}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  ⇅ Swap
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                  🟢 Destination Room / Lab / Hall
                </label>
                <select
                  value={destId}
                  onChange={e => {
                    setDestId(e.target.value);
                    setInspectedId(e.target.value);
                  }}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {(['ground', 'first', 'second']).map(fl => (
                    <optgroup key={fl} label={`━━ ${FLOOR_NAMES[fl].toUpperCase()} ━━`}>
                      {groupedRooms[fl].map(r => (
                        <option key={r.id} value={r.id}>
                          {r.isPin ? `📍 ${r.name}` : `[${r.code}] ${r.name}`}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {/* QUICK ROOM SEARCH */}
              <div className="pt-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search room no. or name (e.g. B 110, Library, Canteen)..."
                  className="w-full text-xs bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B7BE0]"
                />
                {searchQuery.trim() && (
                  <div className="mt-1.5 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-md">
                    {searchMatches.length === 0 ? (
                      <div className="p-2.5 text-xs text-slate-400">No matching room found</div>
                    ) : (
                      searchMatches.map(r => (
                        <button
                          key={r.id}
                          onClick={() => {
                            setDestId(r.id);
                            setInspectedId(r.id);
                            setSearchQuery('');
                            if (viewMode !== '3d') setViewMode(r.floor);
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-[#F1ECFA] transition flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-800">{r.code} — {r.name}</div>
                            <div className="text-[10px] text-slate-500">{FLOOR_NAMES[r.floor]} • {DEPT_COLORS[r.dept].label}</div>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-600">Go →</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* TURN-BY-TURN STEP INSTRUCTIONS */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Turn-by-Turn Directions</h3>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F1ECFA] text-[#4B3285] border border-[#D9CBF7]">
                {routeData.isSameFloor
                  ? `Same Floor (${FLOOR_NAMES[routeData.start.floor]})`
                  : `${FLOOR_NAMES[routeData.start.floor]} → ${FLOOR_NAMES[routeData.dest.floor]}`}
              </span>
            </div>

            {!routeData.isSameFloor && (
              <div className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold text-amber-800">Jump Floor:</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setViewMode(routeData.start.floor)}
                    className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold"
                  >
                    1. {FLOOR_NAMES[routeData.start.floor]}
                  </button>
                  <button
                    onClick={() => setViewMode(routeData.dest.floor)}
                    className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold"
                  >
                    2. {FLOOR_NAMES[routeData.dest.floor]}
                  </button>
                  <button
                    onClick={() => setViewMode('3d')}
                    className="px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-[10px] font-bold"
                  >
                    3D
                  </button>
                </div>
              </div>
            )}

            <ol className="space-y-2 text-xs text-slate-700 overflow-y-auto flex-1">
              {routeData.steps.map((step, idx) => (
                <li
                  key={idx}
                  onClick={() => setViewMode(step.floor)}
                  className={`cursor-pointer p-2.5 rounded-xl border transition flex items-start gap-2.5 ${
                    step.highlight ? 'bg-amber-50 border-amber-300 font-semibold' : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <span className="text-sm leading-none mt-0.5">{step.icon}</span>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Step {idx + 1} • {FLOOR_NAMES[step.floor]}
                    </div>
                    <div className="text-slate-800 leading-snug mt-0.5">{step.text}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* SELECTED ROOM INSPECTOR */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-sm border border-slate-800">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-sky-400">
                  {FLOOR_NAMES[inspectedRoom.floor]}
                </span>
                <h4 className="text-sm font-bold mt-1.5">{inspectedRoom.name}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{DEPT_COLORS[inspectedRoom.dept].label}</p>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 border border-slate-700">
                {inspectedRoom.code}
              </span>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center gap-2">
              <button
                onClick={() => setStartId(inspectedRoom.id)}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition"
              >
                Set as Start
              </button>
              <button
                onClick={() => setDestId(inspectedRoom.id)}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                Navigate Here
              </button>
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN MAP VIEWPORT */}
        <main className="campus-map-main flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden relative min-h-[640px]">
          {/* TOOLBAR */}
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 z-20">
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-extrabold text-slate-800">{floorTitles[viewMode]}</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                <span className="text-red-600 font-bold">N ↑</span> North Up
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {viewMode === '3d' && (
                <div className="flex items-center gap-1.5 mr-2 bg-amber-50 border border-amber-200 px-2 py-1 rounded-lg">
                  <span className="text-[11px] font-bold text-amber-800">3D Spread:</span>
                  <input
                    type="range"
                    min="110"
                    max="240"
                    value={isoSpread}
                    onChange={e => setIsoSpread(Number(e.target.value))}
                    className="w-20 accent-amber-600 cursor-pointer"
                  />
                </div>
              )}
              <button
                onClick={() => setTransform(p => ({ ...p, scale: Math.min(3.5, p.scale * 1.2) }))}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold"
              >
                +
              </button>
              <button
                onClick={() => setTransform(p => ({ ...p, scale: Math.max(0.6, p.scale * 0.83) }))}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold"
              >
                −
              </button>
              <button
                onClick={() => setTransform({ scale: 1, x: 0, y: 0 })}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold"
              >
                Fit Map
              </button>
            </div>
          </div>

          {/* INTERACTIVE CANVAS */}
          <div
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="flex-1 relative overflow-hidden bg-[#F1ECFA] cursor-grab active:cursor-grabbing flex items-center justify-center"
          >
            <div
              style={{
                transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
                transformOrigin: 'center'
              }}
              className="w-full h-full flex items-center justify-center transition-transform duration-75 ease-out"
            >
              {viewMode !== '3d' ? (
                <div className="w-full h-full flex items-center justify-center p-2">
                  <FloorPlanSVG
                    floorKey={viewMode}
                    routeData={routeData}
                    startId={startId}
                    destId={destId}
                    inspectedId={inspectedId}
                    onRoomClick={handleRoomClick}
                    onHoverRoom={(e, room) => setTooltip({ x: e.clientX, y: e.clientY, room })}
                    onLeaveRoom={() => setTooltip(null)}
                  />
                </div>
              ) : (
                /* 3D ISOMETRIC STACKED L-SHAPE VIEW */
                <div className="w-full h-full flex flex-col items-center justify-center relative py-4" style={{ perspective: '1800px' }}>
                  <div className="text-xs font-bold text-slate-600 bg-white/90 px-3 py-1 rounded-full shadow-xs border border-slate-200 mb-2 z-30">
                    Click any floor badge to inspect in 2D • Active route arrows shown across stacked L-floors
                  </div>
                  <div className="campus-map-3d-wrap relative w-[680px] sm:w-[780px] h-[640px] flex items-center justify-center">
                    {[
                      { key: 'second', label: 'SECOND FLOOR', sub: 'Architecture • Computer • EC', zOffset: -isoSpread, zIdx: 30 },
                      { key: 'first', label: 'FIRST FLOOR', sub: 'Central Library • IT • Comp • EC', zOffset: 0, zIdx: 20 },
                      { key: 'ground', label: 'GROUND FLOOR', sub: 'Admin • Halls • Textile • Elec', zOffset: isoSpread, zIdx: 10 }
                    ].map(fl => {
                      const hasRoute = Boolean(routeData.segments[fl.key]);
                      return (
                        <div
                          key={fl.key}
                          style={{
                            transform: `translateY(${fl.zOffset}px) rotateX(54deg) rotateZ(-32deg) scale(0.84)`,
                            zIndex: fl.zIdx,
                            boxShadow: '0 22px 45px -12px rgba(15, 23, 42, 0.28)'
                          }}
                          className={`campus-map-3d-floor absolute w-[620px] sm:w-[700px] h-[520px] bg-white/95 rounded-2xl border-2 border-slate-400 p-2 transition-transform duration-300 ${
                            hasRoute ? 'ring-4 ring-emerald-400/80' : 'ring-1 ring-slate-300'
                          }`}
                        >
                          <div
                            onClick={() => setViewMode(fl.key)}
                            style={{ transform: 'rotateZ(32deg) rotateX(-35deg)' }}
                            className="cursor-pointer absolute -left-4 top-6 z-40 bg-slate-900 hover:bg-[#8060C5] text-white px-3.5 py-1.5 rounded-xl shadow-lg border border-slate-700 transition flex items-center gap-2"
                          >
                            <span className={`w-2.5 h-2.5 rounded-full ${hasRoute ? 'bg-emerald-400 animate-ping' : 'bg-slate-400'}`} />
                            <div>
                              <div className="text-xs font-extrabold tracking-wide">{fl.label}</div>
                              <div className="text-[9px] text-slate-300">{fl.sub}</div>
                            </div>
                          </div>
                          <FloorPlanSVG
                            floorKey={fl.key}
                            routeData={routeData}
                            startId={startId}
                            destId={destId}
                            inspectedId={inspectedId}
                            onRoomClick={handleRoomClick}
                            onHoverRoom={(e, room) => setTooltip({ x: e.clientX, y: e.clientY, room })}
                            onLeaveRoom={() => setTooltip(null)}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* HOVER TOOLTIP */}
            {tooltip && (
              <div
                style={{ left: tooltip.x + 14, top: tooltip.y + 14 }}
                className="fixed z-50 pointer-events-none bg-slate-900/95 text-white px-3 py-2 rounded-xl shadow-xl border border-slate-700 text-xs max-w-xs"
              >
                <div className="font-mono text-[10px] font-bold text-sky-400">
                  {FLOOR_NAMES[tooltip.room.floor].toUpperCase()} • {tooltip.room.code}
                </div>
                <div className="font-bold text-white">{tooltip.room.name}</div>
                <div className="text-[11px] text-slate-300">{DEPT_COLORS[tooltip.room.dept].label}</div>
              </div>
            )}
          </div>

          {/* DEPARTMENT COLOR LEGEND */}
          <div className="bg-white border-t border-slate-200 px-3 py-2.5 z-20">
            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold">
              {(['ADMIN', 'ARCH', 'COMP', 'EC', 'IT', 'ELEC', 'TEXTILE', 'LIBRARY']).map(key => (
                <div
                  key={key}
                  style={{ backgroundColor: DEPT_COLORS[key].fill, color: DEPT_COLORS[key].text }}
                  className="px-2.5 py-1 rounded-lg shadow-2xs"
                >
                  {DEPT_COLORS[key].label}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}