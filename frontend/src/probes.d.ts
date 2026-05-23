import * as $protobuf from "protobufjs";
import Long = require("long");

/** Namespace probes. */
export namespace probes {

    /** Origin enum. */
    enum Origin {

        /** ORIGIN_UNKNOWN value */
        ORIGIN_UNKNOWN = 0,

        /** ORIGIN_NASA value */
        ORIGIN_NASA = 1,

        /** ORIGIN_ESA value */
        ORIGIN_ESA = 2,

        /** ORIGIN_ROSCOSMOS value */
        ORIGIN_ROSCOSMOS = 3,

        /** ORIGIN_CNSA value */
        ORIGIN_CNSA = 4,

        /** ORIGIN_ISRO value */
        ORIGIN_ISRO = 5,

        /** ORIGIN_JAXA value */
        ORIGIN_JAXA = 6,

        /** ORIGIN_UAESA value */
        ORIGIN_UAESA = 8,

        /** ORIGIN_KARI value */
        ORIGIN_KARI = 9,

        /** ORIGIN_ISA value */
        ORIGIN_ISA = 10,

        /** ORIGIN_OTHER value */
        ORIGIN_OTHER = 7
    }

    /** GeneralLocation enum. */
    enum GeneralLocation {

        /** LOC_UNKNOWN value */
        LOC_UNKNOWN = 0,

        /** LOC_SUN value */
        LOC_SUN = 1,

        /** LOC_MERCURY value */
        LOC_MERCURY = 2,

        /** LOC_VENUS value */
        LOC_VENUS = 3,

        /** LOC_EARTH value */
        LOC_EARTH = 4,

        /** LOC_MARS value */
        LOC_MARS = 5,

        /** LOC_JUPITER value */
        LOC_JUPITER = 6,

        /** LOC_SATURN value */
        LOC_SATURN = 7,

        /** LOC_URANUS value */
        LOC_URANUS = 8,

        /** LOC_NEPTUNE value */
        LOC_NEPTUNE = 9,

        /** LOC_MOON value */
        LOC_MOON = 10,

        /** LOC_ASTEROID_BELT value */
        LOC_ASTEROID_BELT = 11,

        /** LOC_PLUTO value */
        LOC_PLUTO = 12,

        /** LOC_OTHER_OBJECTS value */
        LOC_OTHER_OBJECTS = 13,

        /** LOC_INTERSTELLAR value */
        LOC_INTERSTELLAR = 14
    }

    /**
     * Properties of a Date.
     * @deprecated Use probes.Date.$Properties instead.
     */
    interface IDate extends probes.Date.$Properties {
    }

    /** Represents a Date. */
    class Date {

        /**
         * Constructs a new Date.
         * @param [properties] Properties to set
         */
        constructor(properties?: probes.Date.$Properties);

        /** Unknown fields preserved while decoding */
        $unknowns?: Uint8Array[];

        /** Date year. */
        year: number;

        /** Date month. */
        month: number;

        /** Date day. */
        day: number;

        /**
         * Creates a new Date instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Date instance
         */
        static create(properties: probes.Date.$Shape): probes.Date & probes.Date.$Shape;
        static create(properties?: probes.Date.$Properties): probes.Date;

        /**
         * Encodes the specified Date message. Does not implicitly {@link probes.Date.verify|verify} messages.
         * @param message Date message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: probes.Date.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Date message, length delimited. Does not implicitly {@link probes.Date.verify|verify} messages.
         * @param message Date message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: probes.Date.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Date message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {probes.Date & probes.Date.$Shape} Date
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): probes.Date & probes.Date.$Shape;

        /**
         * Decodes a Date message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {probes.Date & probes.Date.$Shape} Date
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): probes.Date & probes.Date.$Shape;

        /**
         * Verifies a Date message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Date message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Date
         */
        static fromObject(object: { [k: string]: any }): probes.Date;

        /**
         * Creates a plain object from a Date message. Also converts values to other types if specified.
         * @param message Date
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: probes.Date, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Date to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Date
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Date {

        /** Properties of a Date. */
        interface $Properties {

            /** Date year */
            year?: (number|null);

            /** Date month */
            month?: (number|null);

            /** Date day */
            day?: (number|null);

            /** Unknown fields preserved while decoding */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Date. */
        type $Shape = probes.Date.$Properties;
    }

    /**
     * Properties of a Destination.
     * @deprecated Use probes.Destination.$Properties instead.
     */
    interface IDestination extends probes.Destination.$Properties {
    }

    /** Represents a Destination. */
    class Destination {

        /**
         * Constructs a new Destination.
         * @param [properties] Properties to set
         */
        constructor(properties?: probes.Destination.$Properties);

        /** Unknown fields preserved while decoding */
        $unknowns?: Uint8Array[];

        /** Destination specificLocation. */
        specificLocation: string;

        /** Destination generalLocation. */
        generalLocation: probes.GeneralLocation;

        /** Destination date. */
        date?: (probes.Date.$Properties|null);

        /**
         * Creates a new Destination instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Destination instance
         */
        static create(properties: probes.Destination.$Shape): probes.Destination & probes.Destination.$Shape;
        static create(properties?: probes.Destination.$Properties): probes.Destination;

        /**
         * Encodes the specified Destination message. Does not implicitly {@link probes.Destination.verify|verify} messages.
         * @param message Destination message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: probes.Destination.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Destination message, length delimited. Does not implicitly {@link probes.Destination.verify|verify} messages.
         * @param message Destination message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: probes.Destination.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Destination message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {probes.Destination & probes.Destination.$Shape} Destination
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): probes.Destination & probes.Destination.$Shape;

        /**
         * Decodes a Destination message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {probes.Destination & probes.Destination.$Shape} Destination
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): probes.Destination & probes.Destination.$Shape;

        /**
         * Verifies a Destination message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Destination message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Destination
         */
        static fromObject(object: { [k: string]: any }): probes.Destination;

        /**
         * Creates a plain object from a Destination message. Also converts values to other types if specified.
         * @param message Destination
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: probes.Destination, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Destination to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Destination
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Destination {

        /** Properties of a Destination. */
        interface $Properties {

            /** Destination specificLocation */
            specificLocation?: (string|null);

            /** Destination generalLocation */
            generalLocation?: (probes.GeneralLocation|null);

            /** Destination date */
            date?: (probes.Date.$Properties|null);

            /** Unknown fields preserved while decoding */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Destination. */
        type $Shape = probes.Destination.$Properties;
    }

    /**
     * Properties of a Probe.
     * @deprecated Use probes.Probe.$Properties instead.
     */
    interface IProbe extends probes.Probe.$Properties {
    }

    /** Represents a Probe. */
    class Probe {

        /**
         * Constructs a new Probe.
         * @param [properties] Properties to set
         */
        constructor(properties?: probes.Probe.$Properties);

        /** Unknown fields preserved while decoding */
        $unknowns?: Uint8Array[];

        /** Probe name. */
        name: string;

        /** Probe wikipediaUrl. */
        wikipediaUrl: string;

        /** Probe origins. */
        origins: probes.Origin[];

        /** Probe patchImageUrl. */
        patchImageUrl: string;

        /** Probe destinations. */
        destinations: probes.Destination.$Properties[];

        /**
         * Creates a new Probe instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Probe instance
         */
        static create(properties: probes.Probe.$Shape): probes.Probe & probes.Probe.$Shape;
        static create(properties?: probes.Probe.$Properties): probes.Probe;

        /**
         * Encodes the specified Probe message. Does not implicitly {@link probes.Probe.verify|verify} messages.
         * @param message Probe message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: probes.Probe.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Probe message, length delimited. Does not implicitly {@link probes.Probe.verify|verify} messages.
         * @param message Probe message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: probes.Probe.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Probe message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {probes.Probe & probes.Probe.$Shape} Probe
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): probes.Probe & probes.Probe.$Shape;

        /**
         * Decodes a Probe message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {probes.Probe & probes.Probe.$Shape} Probe
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): probes.Probe & probes.Probe.$Shape;

        /**
         * Verifies a Probe message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Probe message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Probe
         */
        static fromObject(object: { [k: string]: any }): probes.Probe;

        /**
         * Creates a plain object from a Probe message. Also converts values to other types if specified.
         * @param message Probe
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: probes.Probe, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Probe to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Probe
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Probe {

        /** Properties of a Probe. */
        interface $Properties {

            /** Probe name */
            name?: (string|null);

            /** Probe wikipediaUrl */
            wikipediaUrl?: (string|null);

            /** Probe origins */
            origins?: (probes.Origin[]|null);

            /** Probe patchImageUrl */
            patchImageUrl?: (string|null);

            /** Probe destinations */
            destinations?: (probes.Destination.$Properties[]|null);

            /** Unknown fields preserved while decoding */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Probe. */
        type $Shape = probes.Probe.$Properties;
    }

    /**
     * Properties of a ProbeDatabase.
     * @deprecated Use probes.ProbeDatabase.$Properties instead.
     */
    interface IProbeDatabase extends probes.ProbeDatabase.$Properties {
    }

    /** Represents a ProbeDatabase. */
    class ProbeDatabase {

        /**
         * Constructs a new ProbeDatabase.
         * @param [properties] Properties to set
         */
        constructor(properties?: probes.ProbeDatabase.$Properties);

        /** Unknown fields preserved while decoding */
        $unknowns?: Uint8Array[];

        /** ProbeDatabase probes. */
        probes: probes.Probe.$Properties[];

        /**
         * Creates a new ProbeDatabase instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProbeDatabase instance
         */
        static create(properties: probes.ProbeDatabase.$Shape): probes.ProbeDatabase & probes.ProbeDatabase.$Shape;
        static create(properties?: probes.ProbeDatabase.$Properties): probes.ProbeDatabase;

        /**
         * Encodes the specified ProbeDatabase message. Does not implicitly {@link probes.ProbeDatabase.verify|verify} messages.
         * @param message ProbeDatabase message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: probes.ProbeDatabase.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProbeDatabase message, length delimited. Does not implicitly {@link probes.ProbeDatabase.verify|verify} messages.
         * @param message ProbeDatabase message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: probes.ProbeDatabase.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProbeDatabase message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {probes.ProbeDatabase & probes.ProbeDatabase.$Shape} ProbeDatabase
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): probes.ProbeDatabase & probes.ProbeDatabase.$Shape;

        /**
         * Decodes a ProbeDatabase message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {probes.ProbeDatabase & probes.ProbeDatabase.$Shape} ProbeDatabase
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): probes.ProbeDatabase & probes.ProbeDatabase.$Shape;

        /**
         * Verifies a ProbeDatabase message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProbeDatabase message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProbeDatabase
         */
        static fromObject(object: { [k: string]: any }): probes.ProbeDatabase;

        /**
         * Creates a plain object from a ProbeDatabase message. Also converts values to other types if specified.
         * @param message ProbeDatabase
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: probes.ProbeDatabase, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProbeDatabase to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ProbeDatabase
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ProbeDatabase {

        /** Properties of a ProbeDatabase. */
        interface $Properties {

            /** ProbeDatabase probes */
            probes?: (probes.Probe.$Properties[]|null);

            /** Unknown fields preserved while decoding */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ProbeDatabase. */
        type $Shape = probes.ProbeDatabase.$Properties;
    }
}
