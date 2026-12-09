// CAMERA for "The Sliced Bread Ban": one continuous take per beat (cuts only at a location / time change, 13 takes, ASL ~3.7 s;
// reference 3.4-5 s). Inside a take the camera travels subject to subject and lands ON the narration word (03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {MARK} from './stage';

export const PROPS: Props = {
  sold: [MARK.soldSign, [0.4, 0.25, 0.05]],
  fire: [[11.5, 1.35, -1.1], [0.6, 0.45, 0.15]],
  blueprint: [[11.45, 0.95, -0.98], [0.38, 0.1, 0.25]],
  calendar: [MARK.calendar, [0.05, 0.36, 0.3]],
  wsMachine: [[MARK.wsMachine[0], 0.72, MARK.wsMachine[2]], [0.76, 0.72, 0.3]],
  blades: [[MARK.wsMachine[0], 1.1, MARK.wsMachine[2] + 0.15], [0.3, 0.3, 0.15]],
  storeMachine: [[MARK.storeMachine[0], 0.72, MARK.storeMachine[2]], [0.76, 0.72, 0.3]],
  bakerySign: [MARK.bakerySign, [0.05, 0.3, 0.75]],
  poster: [MARK.poster, [0.05, 0.38, 0.25]],
  news1: [[-4.6, 0.82, 6.48], [0.21, 0.28, 0.05]],
  order: [MARK.order, [0.24, 0.31, 0.05]],
  fatLoaf: [[MARK.fatLoaf[0], 0.6, MARK.fatLoaf[2]], [0.35, 0.25, 0.25]],
  stack: [[MARK.stack[0], 0.8, MARK.stack[2]], [0.16, 0.16, 0.16]],
  museumMachine: [[MARK.museum[0], 1.05, MARK.museum[2]], [0.95, 0.75, 0.45]],
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'the jeweler outside his sold store; push in on "machine" as the idea bulb pops', keys: [
    K(R.hook, ['magee', 'prop:sold'], 'FS', 186, 8, 50, {push: 1.05, arc: 3}),
    K(T('hook', 'machine'), 'magee', 'MCU', 182, 4, 45, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 'fire', why: 'cut (time change): night, the workshop burns; crane down onto the burning blueprints', keys: [
    K(R.fire, ['magee', 'prop:fire'], 'FS', 8, 8, 55, {push: 1.05}),
    K(T('fire', 'blueprint'), 'prop:blueprint', 'CU', -40, 35, 45, {move: 'arc', lead: 0.35, dur: 0.7, push: 1.08})]},
  {name: 'restart', why: 'cut (time change): he starts over; travel to the calendar on "Ten", out to the machine on "new", in to the blades on "slice"', keys: [
    K(R.restart, 'magee', 'MS', -35, 8, 50, {push: 1.05}),
    K(T('restart', 'Ten'), 'prop:calendar', 'CU', -90, 8, 45, {move: 'arc', lead: 0.25, dur: 0.6}),
    K(T('restart', 'new'), 'prop:wsMachine', 'FS', -5, 25, 55, {move: 'arc', lead: 0.2, dur: 0.5}),
    K(T('restart', 'slice'), 'prop:blades', 'CU', -15, 18, 45, {move: 'arc', lead: 0.15, dur: 0.6, push: 1.06}),
    K(T('restart', 'so'), 'arms:magee', 'MCU', -10, 4, 45, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'bench', why: 'cut (location): the first machine at Frank Bench\'s bakery; tilt up to the shop sign on "Chillicothe"', keys: [
    K(R.bench, ['goldman', 'magee'], 'MS', -78, 12, 50, {push: 1.04, arc: 4}),
    K(T('bench', 'Chillicothe'), 'prop:bakerySign', 'CU', -90, 8, 45, {move: 'arc', lead: 0.25, dur: 0.8})]},
  {name: 'ad', why: 'cut: the ad poster word for word, then arc onto the first customer with her loaf', keys: [
    K(R.ad, 'prop:poster', 'CU', 105, 2, 40, {push: 1.06}),
    K(T('ad', 'since'), ['woman', 'goldman'], 'MS', 88, 6, 50, {move: 'arc', lead: 0.3, dur: 0.8, arc: 4})]},
  {name: 'boom', why: 'cut (time change): five years later, the whole street carries sliced bread', keys: [
    K(R.boom, 'woman', 'FS', 15, 6, 45, {push: 1.06})]},
  {name: 'ban', why: 'cut (time change): the paperboy shouts; push into the headline on "banned"', keys: [
    K(R.ban, ['paperboy', 'woman', 'shopper2'], 'MS', 4, 6, 45, {push: 1.04}),
    K(T('ban', 'banned'), 'prop:news1', 'CU', 2, 4, 40, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.06})]},
  {name: 'why', why: 'cut (location): the official and his order; arc onto the fat-wrapped loaf on "heavier"', keys: [
    K(R.why, ['banker', 'prop:order'], 'MS', -10, 6, 45, {push: 1.04}),
    K(T('why', 'heavier'), 'prop:fatLoaf', 'CU', -15, 20, 40, {move: 'arc', lead: 0.25, dur: 0.7})]},
  {name: 'kitchen', why: 'cut (location): the mother at her letter; pull back on "husband" as he rushes in', keys: [
    K(R.kitchen, 'shopper', 'MS', 15, 8, 45, {push: 1.05}),
    K(T('kitchen', 'husband'), ['shopper', 'man'], 'FS', 12, 8, 50, {move: 'arc', lead: 0.3, dur: 0.8})]},
  {name: 'slices', why: 'cut: slicing in a hurry; crane to the growing stack on "bread", back to her face on "hurry"', keys: [
    K(R.slices, 'arms:shopper', 'MCU', 20, 14, 45, {push: 1.08}),
    K(T('slices', 'bread'), 'prop:stack', 'CU', 15, 32, 40, {move: 'arc', lead: 0.2, dur: 0.6}),
    K(T('slices', 'hurry'), 'shopper', 'CU', 18, 6, 40, {move: 'arc', lead: 0.25, dur: 0.5})]},
  {name: 'stern', why: 'cut (location): the policeman at the bakery; push in on "stern"', keys: [
    K(R.stern, ['cop', 'baker'], 'MS', 15, 5, 45, {push: 1.04}),
    K(T('stern', 'stern'), 'cop', 'MCU', 8, 3, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'repeal', why: 'cut (time change): golden hour, the street cheers; travel to the official on "man", push in on "expected"', keys: [
    K(R.repeal, ['paperboy', 'woman', 'youngwoman'], 'FS', 6, 6, 45, {push: 1.05}),
    K(T('repeal', 'man'), 'banker', 'MS', -10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9}),
    K(T('repeal', 'expected'), 'banker', 'MCU', -6, 3, 40, {move: 'arc', lead: 0.2, dur: 0.6, push: 1.06})]},
  {name: 'museum', why: 'cut (time change): today, the machine under a museum spotlight; slow push to the end', keys: [
    K(R.museum, 'prop:museumMachine', 'FS', 14, 12, 40, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
