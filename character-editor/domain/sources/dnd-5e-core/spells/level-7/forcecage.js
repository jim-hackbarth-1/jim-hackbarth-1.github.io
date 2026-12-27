
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Forcecage {

    static get name() { return "forcecage"; }
    static get title() { return "Forcecage"; }
    static get level() { return 7; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "warlock", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "100 feet"; }
    static get components() { return "V, S, M (ruby dust worth 1,500 gp)"; }
    static get duration() { return "1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(Forcecage, Forcecage.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "charisma" });
        tempFeatures.push(character.getSpellCard(Forcecage, Forcecage.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Forcecage.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            An immobile, invisible, cube-shaped prison composed of magical force springs into existence around an area you choose within range. The prison can be a cage or a solid box as you choose.
        </p>
        <p>
            A prison in the shape of a cage can be up to 20 feet on a side and is made from 1/2-inch diameter bars spaced 1/2 inch apart.
        </p>
        <p>
            A prison in the shape of a box can be up to 10 feet on a side, creating a solid barrier that prevents any matter from passing through it and blocking any spells cast into or out of the area.
        </p>
        <p>
            When you cast the spell, any creature that is completely inside the cage's area is trapped. Creatures only partially within the area, or those too large to fit inside the area, are pushed away from the center of the area until they are completely outside the area.
        </p>
        <p>
            A creature inside the cage can't leave it by nonmagical means. If the creature tries to use teleportation or interplanar travel to leave the cage, it must first make a Charisma saving throw. On a success, the creature can use that magic to exit the cage. On a failure, the creature can't exit the cage and wastes the use of the spell or effect. The cage also extends into the Ethereal Plane, blocking ethereal travel.
        </p>
        <p>
            This spell can't be dispelled by dispel magic.
        </p>
    `;

}
