
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class FindThePath {

    static get name() { return "find-the-path"; }
    static get title() { return "Find the Path"; }
    static get level() { return 6; }
    static get school() { return "divination"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "cleric", "druid"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "Self"; }
    static get components() { return "V, S, M (a set of divinatory tools – such as bones, ivory sticks, cards, teeth, or carved runes – worth 100 gp, and an object from the location you wish to find)"; }
    static get duration() { return "Concentration, up to 1 day"; }
    static get html() { return DnD5ESource.getSpellHtml(FindThePath, FindThePath.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(FindThePath, FindThePath.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = FindThePath.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            This spell allows you to find the shortest, most direct physical route to a specific fixed location that you are familiar with on the same plane of existence. If you name a destination on another plane of existence, a destination that moves (such as a mobile fortress), or a destination that isn’t specific (such as "a green dragon’s lair”), the spell fails.
        </p>
        <p>
            For the duration, as long as you are on the same plane of existence as the destination, you know how far it is and in what direction it lies. While you are traveling there, whenever you are presented with a choice of paths along the way, you automatically determine which path is the shortest and most direct route (but not necessarily the safest route) to the destination.
        </p>
    `;

}
