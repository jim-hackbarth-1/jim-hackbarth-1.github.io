
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ControlWeather {

    static get name() { return "control-weather"; }
    static get title() { return "Control Weather"; }
    static get level() { return 8; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric", "druid", "wizard"]; }
    static get castingTime() { return "10 minutes"; }
    static get range() { return "Self (5-mile radius)"; }
    static get components() { return "V, S, M (burning incense and bits of earth and wood mixed in water)"; }
    static get duration() { return "Concentration, Up to 8 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(ControlWeather, ControlWeather.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(ControlWeather, ControlWeather.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ControlWeather.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You take control of the weather within 5 miles of you for the duration. You must be outdoors to cast this spell. Moving to a place where you don’t have a clear path to the sky ends the spell early.
        </p>
        <p>
            When you cast the spell, you change the current weather conditions, which are determined by the DM based on the climate and season. You can change precipitation, temperature, and wind. It takes 1d4 x 10 minutes for the new conditions to take effect. Once they do so, you can change the conditions again. When the spell ends, the weather gradually returns to normal.
        </p>
        <p>
            When you change the weather conditions, find a current condition on the following tables and change its stage by one, up or down. When changing the wind, you can change its direction.
        </p>
        <p>
            <table>
                <caption>Precipitation</caption>
                <tr>
                    <td>Stage 1</td>
                    <td>Clear</td>
                </tr>
                <tr>
                    <td>Stage 2</td>
                    <td>Light clouds</td>
                </tr>
                <tr>
                    <td>Stage 3</td>
                    <td>Overcast or ground fog</td>
                </tr>
                <tr>
                    <td>Stage 4</td>
                    <td>Rain, hail or snow</td>
                </tr>
                <tr>
                    <td>Stage 5</td>
                    <td>Torrential rain, driving hail or blizzard</td>
                </tr>
            </table>
        </p>
        <p>
            <table>
                <caption>Temperature</caption>
                <tr>
                    <td>Stage 1</td>
                    <td>Unbearable heat</td>
                </tr>
                <tr>
                    <td>Stage 2</td>
                    <td>Hot</td>
                </tr>
                <tr>
                    <td>Stage 3</td>
                    <td>Warm</td>
                </tr>
                <tr>
                    <td>Stage 4</td>
                    <td>Cool</td>
                </tr>
                <tr>
                    <td>Stage 5</td>
                    <td>Cold</td>
                </tr>
                <tr>
                    <td>Stage 6</td>
                    <td>Arctic cold</td>
                </tr>
            </table>
        </p>
        <p>
            <table>
                <caption>Wind</caption>
                <tr>
                    <td>Stage 1</td>
                    <td>Calm</td>
                </tr>
                <tr>
                    <td>Stage 2</td>
                    <td>Moderate wind</td>
                </tr>
                <tr>
                    <td>Stage 3</td>
                    <td>Strong wind</td>
                </tr>
                <tr>
                    <td>Stage 4</td>
                    <td>Gale</td>
                </tr>
                <tr>
                    <td>Stage 5</td>
                    <td>Storm</td>
                </tr>
            </table>
        </p>
    `;

}
