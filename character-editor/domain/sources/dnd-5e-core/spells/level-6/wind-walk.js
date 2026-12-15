
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class WindWalk {

    static get name() { return "wind-walk"; }
    static get title() { return "Wind Walk"; }
    static get level() { return 6; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S, M (fire and holy water)"; }
    static get duration() { return "8 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(WindWalk, WindWalk.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(WindWalk, WindWalk.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = WindWalk.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You and up to ten willing creatures you can see within range assume a gaseous form for the duration, appearing as wisps of cloud. While in this cloud form, a creature has a flying speed of 300 feet and has resistance to damage from nonmagical weapons. The only actions a creature can take in this form are the Dash action or to revert to its normal form.
        </p>
        <p>
            Reverting takes 1 minute, during which time a creature is incapacitated and can’t move. Until the spell ends, a creature can revert to cloud form, which also requires the 1-minute transformation.
        </p>
        <p>
            If a creature is in cloud form and flying when the effect ends, the creature descends 60 feet per round for 1 minute until it lands, which it does safely. If it can’t land after 1 minute, the creature falls the remaining distance.
        </p>
    `;

}
