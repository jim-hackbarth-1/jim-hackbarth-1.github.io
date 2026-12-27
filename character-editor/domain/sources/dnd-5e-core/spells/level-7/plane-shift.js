
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class PlaneShift {

    static get name() { return "plane-shift"; }
    static get title() { return "Plane Shift"; }
    static get level() { return 7; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric", "druid", "sorcerer", "warlock", "wizard"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (a forked, metal rod worth at least 250 gp, attuned to a particular plane of existence)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(PlaneShift, PlaneShift.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "charisma" });
        tempFeatures.push(character.getSpellCard(PlaneShift, PlaneShift.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = PlaneShift.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You and up to eight willing creatures who link hands in a circle are transported to a different plane of existence. You can specify a target destination in general terms, such as the City of Brass on the Elemental Plane of Fire or the palace of Dispater on the second level of the Nine Hells, and you appear in or near that destination. If you are trying to reach the City of Brass, for example, you might arrive in its Street of Steel, before its Gate of Ashes, or looking at the city from across the Sea of Fire, at the DM’s discretion.
        </p>
        <p>
            Alternatively, if you know the sigil sequence of a teleportation circle on another plane of existence, this spell can take you to that circle. If the teleportation circle is too small to hold all the creatures you transported, they appear in the closest unoccupied spaces next to the circle.
        </p>
        <p>
            You can use this spell to banish an unwilling creature to another plane. Choose a creature within your reach and make a melee spell attack against it. On a hit, the creature must make a Charisma saving throw. If the creature fails the save, it is transported to a random location on the plane of existence you specify. A creature so transported must find its own way back to your current plane of existence.
        </p>
    `;

}
