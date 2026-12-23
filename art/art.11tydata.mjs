/* ---- Art page ----

   Layout: "desktop" is a list of columns, "mobile" is one list for small screens
     Move a piece      cut and paste its id
     Hide a piece      take its id out of the list

   Pieces: each id below is one artwork
     process           extra images shown when you click it
     hidden            keeps a piece in this file but never shows it
     css               optional spacing tweaks, for desktop or mobile */

export default {
  sections: [
    {
      heading: "2D ART",
      tool: { name: "Krita", icon: "Krita.png" },

      desktop: [
        ["expressions", "landscape", "glimmer"],
        ["bounty-hunter", "rat-knight", "trixie"],
        ["little-mermaid", "three-chars", "bot", "entrapta"],
      ],

      mobile: [
        "expressions",
        "little-mermaid",
        "bounty-hunter",
        "jade-winglet",
        "rat-knight",
        "glimmer",
        "trixie",
        "landscape",
        "three-chars",
        "entrapta",
        "bot",
      ],
    },

    {
      heading: "3D ART",
      tool: { name: "Blender", icon: "Blender.png" },

      desktop: [
        ["twilight-3d", "vzero-env"],
        ["fdef-models", "reya-walk"],
      ],

      mobile: ["twilight-3d", "reya-walk", "vzero-env", "fdef-models"],
    },
  ],

  pieces: {
    // ---- 2D ----

    "expressions": {
      src: "/art/images/ExpressionSheet.png",
      alt: "Character Expression Sheet",
      label: "Character Design",
      caption:
        "An expression sheet from a character design class, trying to capture both a range of emotions and head angles",
      css: { desktop: "margin-top: 50px" },
    },

    "rat-knight": {
      src: "/art/images/RatKnight_final.png",
      alt: "Rat Knight Character Art",
      label: "Illustration",
      caption:
        "One of my characters from a role-playing game— a rat-turned-human-knight with a love of symphonic music",
      process: [
        { src: "/art/images/RatKnight_1.png", caption: "Initial thumbnail sketches, exploring a couple different compositions" },
        { src: "/art/images/RatKnight_2.png", caption: "Different color palettes applied to the composition sketches. I aimed for something a little unearthly and unsettling" },
        { src: "/art/images/RatKnight_3.png", caption: "Final composition sketch, cleaning up the robe and gambeson underneath, and adding details to the hands" },
        { src: "/art/images/RatKnight_4.png", caption: "Flat color pass, locking in shapes and colors without doing shading or details yet" },
      ],
    },

    "glimmer": {
      src: "/art/images/Glimmer.png",
      alt: "Glimmer Character Art",
      label: "Illustration",
      caption:
        "Fanart of the character Glimmer from the animated series She-Ra and the Princesses of Power",
    },

    "entrapta": {
      src: "/art/images/Entrapta.png",
      alt: "Entrapta Character Art",
      label: "Character Practice",
      caption:
        "Fanart of the character Entrapta from the animated series She-Ra and the Princesses of Power",
    },

    "bounty-hunter": {
      src: "/art/images/Bounty Hunter_framed.png",
      alt: "Bounty Hunter Character Art",
      label: "Character Design",
      caption:
        "Character design assignment for a wild west setting with elements of tech and magic weapons.",
      css: { desktop: "margin-top: 50px" },
      process: [
        { src: "/art/images/Bounty Hunter_lineArt.png", caption: "The clean line art pass. My goal was a design that read strongly as \"cowboy\" but was also fresh and unique." },
      ],
    },

    "three-chars": {
      src: "/art/images/ThreeCharacters.png",
      alt: "Three-Character Lineup",
      label: "Character Design",
      caption:
        "Three character designs from the same old-growth fantasy world, using motifs like antlers to tie them together.",
    },

    "landscape": {
      src: "/art/images/Landscape_final.png",
      alt: "Landscape 2D Art",
      label: "Illustration",
      caption: "Digital painting based on a photo taken in Japan",
      process: [
        { src: "/art/images/Landscape_thumbnails.png", caption: "Thumbnails for different landscape concepts, focusing on simplifying details and exaggerating the core focus of each" },
      ],
    },

    "trixie": {
      src: "/art/images/Trixie_final.png",
      alt: "Trixie Poster",
      label: "Illustration",
      caption:
        "Fanart of My Little Pony, attempting to combine the show's cartoony, flat-color look with the style of vintage magic show posters",
      process: [
        { src: "/art/images/Trixie_alt.png", caption: "Alternate poster option, with less focus on the character and more emphasis on composition" },
        { src: "/art/images/Trixie_1.png", caption: "Initial thumbnails, where I rapidly roughed out different composition options" },
        { src: "/art/images/Trixie_2.png", caption: "Colored thumbnails, helping me ideate palette and values. I wanted to stay true to the original character's colors but exaggerate the yellows for more excitement" },
        { src: "/art/images/Trixie_3.png", caption: "I narrowed down the compositions I was most interested in and added some details and notes" },
        { src: "/art/images/Trixie_4.png", caption: "Final composition thumbnail, blocking out the face and creating a more active pose" },
        { src: "/art/images/Trixie_5.png", caption: "Flat colors, marking the final shapes and color palette" },
      ],
    },

    "little-mermaid": {
      src: "/art/images/TLM_KeyArt.png",
      alt: "The Little Mermaid Key Art",
      label: "Illustration",
      caption: "Key art from a reimagining of The Little Mermaid",
      process: [
        { src: "/art/images/TLM_Compositions.png", caption: "Initial composition sketches" },
        { src: "/art/images/TLM_Color.png", caption: "Color pass to block out the palette I wanted to use" },
        { src: "/art/images/TLM_InProgress.png", caption: "In-progress image— most elements drawn but not fully rendered" },
      ],
    },

    "bot": {
      src: "/art/images/Bot.png",
      alt: "Rusty Bot Painterly",
      label: "Illustration",
      caption:
        "Practice with a painterly art style, depicting a rusted robot inspired by the animated series She-Ra",
      process: [
        { src: "/art/images/Bot1.png", caption: "Initial thumbnail" },
        { src: "/art/images/Bot2.png", caption: "In-progress look, with most elements partially rendered" },
      ],
    },

    "mara": {
      src: "/art/images/Mara.png",
      alt: "Mara Character Art",
      label: "Illustration",
      caption: "Fanart of the character Mara from the animated series She-Ra",
      css: { desktop: "margin-top: 40px" },
    },

    "jade-winglet": {
      src: "/art/images/WoF_JadeWinglet.png",
      alt: "Wings of Fire Portraits",
      label: "Character Practice",
      caption:
        "Quick portrait studies from the book series Wings of Fire. I kept my lines loose for a more energetic, gestural style.",
      css: { mobile: "margin-top: 20px" },
      process: [
        { src: "/art/images/WoF_Refs.png", caption: "The graphic novel panels I referenced for my piece." },
      ],
    },

    "wof-designs": {
      hidden: true,
      src: "/art/images/WoF_Designs.png",
      alt: "Wings of Fire Designs",
      label: "Character Design",
      caption:
        "Dragon designs based on the book series Wings of Fire, reimagining the characters in a more stylized, graphic novel style.",
      process: [
        { src: "/art/images/HiveWings_Analysis.png", caption: "Source material breakdown and initial sketches for the HiveWing design." },
        { src: "/art/images/LeafWings_Refs.png", caption: "Variations of the LeafWing design to match different characters." },
      ],
    },

    // ---- 3D ----

    "twilight-3d": {
      src: "/art/images/Twilight_winter_W.png",
      alt: "Twilight Sparkle 3D Model",
      label: "Modeling",
      caption:
        "3D model + render of Twilight Sparkle (My Little Pony), using a toon shader and black outline to evoke the 2D style of the show.",
      process: [
        { src: "/art/images/Twilight_base.png", caption: "The model before textures, materials, and lighting were added." },
      ],
    },

    "vzero-env": {
      src: "/art/images/VZeroEnv.png",
      alt: "Glitch Environment 3D Model",
      label: "Environment",
      caption: "3D environment for a level in Version: Zero, my sci-fi roguelike",
      process: [
        { src: "/art/images/VZeroEnv_Glitch.png", caption: "Alternate glitched version of this level that appears during the final sequence" },
        { src: "/art/images/VZeroEnv.mp4", video: true, caption: "In-game appearance of the level" },
        { src: "/art/images/VZeroEnv_Glitch.mp4", video: true, caption: "Flythrough of the glitched level" },
      ],
    },

    "fdef-models": {
      src: "/art/images/FDef_Models.png",
      alt: "Flower Defense 3D Models",
      label: "Modeling",
      caption: "Low-poly 3D models for my tower defense game, Flower Defense",
    },

    "reya-walk": {
      src: "/art/images/Reya_3DWalk.mp4",
      video: true,
      poster: "/art/images/Reya_3DWalk_poster.png",
      label: "Animation",
      caption: "Walk cycle for the player character of Version: Zero, my sci-fi roguelike",
      process: [
        { src: "/art/images/Reya_2DConcepts.png", caption: "Initial character concepts" },
        { src: "/art/images/Reya_2DTurnaround.png", caption: "Front & side views for reference when modeling" },
        { src: "/art/images/Reya_3DWalk.png", caption: "Still image of the final 3D model" },
      ],
    },
  },
};
