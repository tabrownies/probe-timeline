/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const probes = $root.probes = (() => {

    /**
     * Namespace probes.
     * @exports probes
     * @namespace
     */
    const probes = {};

    /**
     * Origin enum.
     * @name probes.Origin
     * @enum {number}
     * @property {number} ORIGIN_UNKNOWN=0 ORIGIN_UNKNOWN value
     * @property {number} ORIGIN_NASA=1 ORIGIN_NASA value
     * @property {number} ORIGIN_ESA=2 ORIGIN_ESA value
     * @property {number} ORIGIN_ROSCOSMOS=3 ORIGIN_ROSCOSMOS value
     * @property {number} ORIGIN_CNSA=4 ORIGIN_CNSA value
     * @property {number} ORIGIN_ISRO=5 ORIGIN_ISRO value
     * @property {number} ORIGIN_JAXA=6 ORIGIN_JAXA value
     * @property {number} ORIGIN_UAESA=8 ORIGIN_UAESA value
     * @property {number} ORIGIN_KARI=9 ORIGIN_KARI value
     * @property {number} ORIGIN_ISA=10 ORIGIN_ISA value
     * @property {number} ORIGIN_OTHER=7 ORIGIN_OTHER value
     */
    probes.Origin = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ORIGIN_UNKNOWN"] = 0;
        values[valuesById[1] = "ORIGIN_NASA"] = 1;
        values[valuesById[2] = "ORIGIN_ESA"] = 2;
        values[valuesById[3] = "ORIGIN_ROSCOSMOS"] = 3;
        values[valuesById[4] = "ORIGIN_CNSA"] = 4;
        values[valuesById[5] = "ORIGIN_ISRO"] = 5;
        values[valuesById[6] = "ORIGIN_JAXA"] = 6;
        values[valuesById[8] = "ORIGIN_UAESA"] = 8;
        values[valuesById[9] = "ORIGIN_KARI"] = 9;
        values[valuesById[10] = "ORIGIN_ISA"] = 10;
        values[valuesById[7] = "ORIGIN_OTHER"] = 7;
        return values;
    })();

    /**
     * GeneralLocation enum.
     * @name probes.GeneralLocation
     * @enum {number}
     * @property {number} LOC_UNKNOWN=0 LOC_UNKNOWN value
     * @property {number} LOC_SUN=1 LOC_SUN value
     * @property {number} LOC_MERCURY=2 LOC_MERCURY value
     * @property {number} LOC_VENUS=3 LOC_VENUS value
     * @property {number} LOC_EARTH=4 LOC_EARTH value
     * @property {number} LOC_MARS=5 LOC_MARS value
     * @property {number} LOC_JUPITER=6 LOC_JUPITER value
     * @property {number} LOC_SATURN=7 LOC_SATURN value
     * @property {number} LOC_URANUS=8 LOC_URANUS value
     * @property {number} LOC_NEPTUNE=9 LOC_NEPTUNE value
     * @property {number} LOC_MOON=10 LOC_MOON value
     * @property {number} LOC_ASTEROID_BELT=11 LOC_ASTEROID_BELT value
     * @property {number} LOC_PLUTO=12 LOC_PLUTO value
     * @property {number} LOC_OTHER_OBJECTS=13 LOC_OTHER_OBJECTS value
     * @property {number} LOC_INTERSTELLAR=14 LOC_INTERSTELLAR value
     */
    probes.GeneralLocation = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "LOC_UNKNOWN"] = 0;
        values[valuesById[1] = "LOC_SUN"] = 1;
        values[valuesById[2] = "LOC_MERCURY"] = 2;
        values[valuesById[3] = "LOC_VENUS"] = 3;
        values[valuesById[4] = "LOC_EARTH"] = 4;
        values[valuesById[5] = "LOC_MARS"] = 5;
        values[valuesById[6] = "LOC_JUPITER"] = 6;
        values[valuesById[7] = "LOC_SATURN"] = 7;
        values[valuesById[8] = "LOC_URANUS"] = 8;
        values[valuesById[9] = "LOC_NEPTUNE"] = 9;
        values[valuesById[10] = "LOC_MOON"] = 10;
        values[valuesById[11] = "LOC_ASTEROID_BELT"] = 11;
        values[valuesById[12] = "LOC_PLUTO"] = 12;
        values[valuesById[13] = "LOC_OTHER_OBJECTS"] = 13;
        values[valuesById[14] = "LOC_INTERSTELLAR"] = 14;
        return values;
    })();

    probes.Date = (function() {

        /**
         * Properties of a Date.
         * @typedef {Object} probes.Date.$Properties
         * @property {number|null} [year] Date year
         * @property {number|null} [month] Date month
         * @property {number|null} [day] Date day
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */

        /**
         * Properties of a Date.
         * @memberof probes
         * @interface IDate
         * @augments probes.Date.$Properties
         * @deprecated Use probes.Date.$Properties instead.
         */

        /**
         * Shape of a Date.
         * @typedef {probes.Date.$Properties} probes.Date.$Shape
         */

        /**
         * Constructs a new Date.
         * @memberof probes
         * @classdesc Represents a Date.
         * @constructor
         * @param {probes.Date.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */
        function Date(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Date year.
         * @member {number} year
         * @memberof probes.Date
         * @instance
         */
        Date.prototype.year = 0;

        /**
         * Date month.
         * @member {number} month
         * @memberof probes.Date
         * @instance
         */
        Date.prototype.month = 0;

        /**
         * Date day.
         * @member {number} day
         * @memberof probes.Date
         * @instance
         */
        Date.prototype.day = 0;

        /**
         * Creates a new Date instance using the specified properties.
         * @function create
         * @memberof probes.Date
         * @static
         * @param {probes.Date.$Properties=} [properties] Properties to set
         * @returns {probes.Date} Date instance
         * @type {{
         *   (properties: probes.Date.$Shape): probes.Date & probes.Date.$Shape;
         *   (properties?: probes.Date.$Properties): probes.Date;
         * }}
         */
        Date.create = function create(properties) {
            return new Date(properties);
        };

        /**
         * Encodes the specified Date message. Does not implicitly {@link probes.Date.verify|verify} messages.
         * @function encode
         * @memberof probes.Date
         * @static
         * @param {probes.Date.$Properties} message Date message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Date.encode = function encode(message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.year != null && Object.hasOwnProperty.call(message, "year"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.year);
            if (message.month != null && Object.hasOwnProperty.call(message, "month"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.month);
            if (message.day != null && Object.hasOwnProperty.call(message, "day"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.day);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Date message, length delimited. Does not implicitly {@link probes.Date.verify|verify} messages.
         * @function encodeDelimited
         * @memberof probes.Date
         * @static
         * @param {probes.Date.$Properties} message Date message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Date.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a Date message from the specified reader or buffer.
         * @function decode
         * @memberof probes.Date
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {probes.Date & probes.Date.$Shape} Date
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Date.decode = function decode(reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.probes.Date(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.year = value;
                        else
                            delete message.year;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.month = value;
                        else
                            delete message.month;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.day = value;
                        else
                            delete message.day;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
            if (_end !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a Date message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof probes.Date
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {probes.Date & probes.Date.$Shape} Date
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Date.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Date message.
         * @function verify
         * @memberof probes.Date
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Date.verify = function verify(message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.year != null && message.hasOwnProperty("year"))
                if (!$util.isInteger(message.year))
                    return "year: integer expected";
            if (message.month != null && message.hasOwnProperty("month"))
                if (!$util.isInteger(message.month))
                    return "month: integer expected";
            if (message.day != null && message.hasOwnProperty("day"))
                if (!$util.isInteger(message.day))
                    return "day: integer expected";
            return null;
        };

        /**
         * Creates a Date message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof probes.Date
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {probes.Date} Date
         */
        Date.fromObject = function fromObject(object, _depth) {
            if (object instanceof $root.probes.Date)
                return object;
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new $root.probes.Date();
            if (object.year != null)
                if (Number(object.year) !== 0)
                    message.year = object.year | 0;
            if (object.month != null)
                if (Number(object.month) !== 0)
                    message.month = object.month | 0;
            if (object.day != null)
                if (Number(object.day) !== 0)
                    message.day = object.day | 0;
            return message;
        };

        /**
         * Creates a plain object from a Date message. Also converts values to other types if specified.
         * @function toObject
         * @memberof probes.Date
         * @static
         * @param {probes.Date} message Date
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Date.toObject = function toObject(message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.year = 0;
                object.month = 0;
                object.day = 0;
            }
            if (message.year != null && message.hasOwnProperty("year"))
                object.year = message.year;
            if (message.month != null && message.hasOwnProperty("month"))
                object.month = message.month;
            if (message.day != null && message.hasOwnProperty("day"))
                object.day = message.day;
            return object;
        };

        /**
         * Converts this Date to JSON.
         * @function toJSON
         * @memberof probes.Date
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Date.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Date
         * @function getTypeUrl
         * @memberof probes.Date
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Date.getTypeUrl = function getTypeUrl(prefix) {
            if (prefix === undefined)
                prefix = "type.googleapis.com";
            return prefix + "/probes.Date";
        };

        return Date;
    })();

    probes.Destination = (function() {

        /**
         * Properties of a Destination.
         * @typedef {Object} probes.Destination.$Properties
         * @property {string|null} [specificLocation] Destination specificLocation
         * @property {probes.GeneralLocation|null} [generalLocation] Destination generalLocation
         * @property {probes.Date.$Properties|null} [date] Destination date
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */

        /**
         * Properties of a Destination.
         * @memberof probes
         * @interface IDestination
         * @augments probes.Destination.$Properties
         * @deprecated Use probes.Destination.$Properties instead.
         */

        /**
         * Shape of a Destination.
         * @typedef {probes.Destination.$Properties} probes.Destination.$Shape
         */

        /**
         * Constructs a new Destination.
         * @memberof probes
         * @classdesc Represents a Destination.
         * @constructor
         * @param {probes.Destination.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */
        function Destination(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Destination specificLocation.
         * @member {string} specificLocation
         * @memberof probes.Destination
         * @instance
         */
        Destination.prototype.specificLocation = "";

        /**
         * Destination generalLocation.
         * @member {probes.GeneralLocation} generalLocation
         * @memberof probes.Destination
         * @instance
         */
        Destination.prototype.generalLocation = 0;

        /**
         * Destination date.
         * @member {probes.Date.$Properties|null|undefined} date
         * @memberof probes.Destination
         * @instance
         */
        Destination.prototype.date = null;

        /**
         * Creates a new Destination instance using the specified properties.
         * @function create
         * @memberof probes.Destination
         * @static
         * @param {probes.Destination.$Properties=} [properties] Properties to set
         * @returns {probes.Destination} Destination instance
         * @type {{
         *   (properties: probes.Destination.$Shape): probes.Destination & probes.Destination.$Shape;
         *   (properties?: probes.Destination.$Properties): probes.Destination;
         * }}
         */
        Destination.create = function create(properties) {
            return new Destination(properties);
        };

        /**
         * Encodes the specified Destination message. Does not implicitly {@link probes.Destination.verify|verify} messages.
         * @function encode
         * @memberof probes.Destination
         * @static
         * @param {probes.Destination.$Properties} message Destination message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Destination.encode = function encode(message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.specificLocation != null && Object.hasOwnProperty.call(message, "specificLocation"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.specificLocation);
            if (message.generalLocation != null && Object.hasOwnProperty.call(message, "generalLocation"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.generalLocation);
            if (message.date != null && Object.hasOwnProperty.call(message, "date"))
                $root.probes.Date.encode(message.date, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Destination message, length delimited. Does not implicitly {@link probes.Destination.verify|verify} messages.
         * @function encodeDelimited
         * @memberof probes.Destination
         * @static
         * @param {probes.Destination.$Properties} message Destination message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Destination.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a Destination message from the specified reader or buffer.
         * @function decode
         * @memberof probes.Destination
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {probes.Destination & probes.Destination.$Shape} Destination
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Destination.decode = function decode(reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.probes.Destination(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.specificLocation = value;
                        else
                            delete message.specificLocation;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.generalLocation = value;
                        else
                            delete message.generalLocation;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.date = $root.probes.Date.decode(reader, reader.uint32(), undefined, _depth + 1, message.date);
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
            if (_end !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a Destination message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof probes.Destination
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {probes.Destination & probes.Destination.$Shape} Destination
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Destination.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Destination message.
         * @function verify
         * @memberof probes.Destination
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Destination.verify = function verify(message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.specificLocation != null && message.hasOwnProperty("specificLocation"))
                if (!$util.isString(message.specificLocation))
                    return "specificLocation: string expected";
            if (message.generalLocation != null && message.hasOwnProperty("generalLocation"))
                switch (message.generalLocation) {
                default:
                    return "generalLocation: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                case 9:
                case 10:
                case 11:
                case 12:
                case 13:
                case 14:
                    break;
                }
            if (message.date != null && message.hasOwnProperty("date")) {
                let error = $root.probes.Date.verify(message.date, _depth + 1);
                if (error)
                    return "date." + error;
            }
            return null;
        };

        /**
         * Creates a Destination message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof probes.Destination
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {probes.Destination} Destination
         */
        Destination.fromObject = function fromObject(object, _depth) {
            if (object instanceof $root.probes.Destination)
                return object;
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new $root.probes.Destination();
            if (object.specificLocation != null)
                if (typeof object.specificLocation !== "string" || object.specificLocation.length)
                    message.specificLocation = String(object.specificLocation);
            if (object.generalLocation !== 0 && (typeof object.generalLocation !== "string" || $root.probes.GeneralLocation[object.generalLocation] !== 0))
                switch (object.generalLocation) {
                default:
                    if (typeof object.generalLocation === "number") {
                        message.generalLocation = object.generalLocation;
                        break;
                    }
                    break;
                case "LOC_UNKNOWN":
                case 0:
                    message.generalLocation = 0;
                    break;
                case "LOC_SUN":
                case 1:
                    message.generalLocation = 1;
                    break;
                case "LOC_MERCURY":
                case 2:
                    message.generalLocation = 2;
                    break;
                case "LOC_VENUS":
                case 3:
                    message.generalLocation = 3;
                    break;
                case "LOC_EARTH":
                case 4:
                    message.generalLocation = 4;
                    break;
                case "LOC_MARS":
                case 5:
                    message.generalLocation = 5;
                    break;
                case "LOC_JUPITER":
                case 6:
                    message.generalLocation = 6;
                    break;
                case "LOC_SATURN":
                case 7:
                    message.generalLocation = 7;
                    break;
                case "LOC_URANUS":
                case 8:
                    message.generalLocation = 8;
                    break;
                case "LOC_NEPTUNE":
                case 9:
                    message.generalLocation = 9;
                    break;
                case "LOC_MOON":
                case 10:
                    message.generalLocation = 10;
                    break;
                case "LOC_ASTEROID_BELT":
                case 11:
                    message.generalLocation = 11;
                    break;
                case "LOC_PLUTO":
                case 12:
                    message.generalLocation = 12;
                    break;
                case "LOC_OTHER_OBJECTS":
                case 13:
                    message.generalLocation = 13;
                    break;
                case "LOC_INTERSTELLAR":
                case 14:
                    message.generalLocation = 14;
                    break;
                }
            if (object.date != null) {
                if (typeof object.date !== "object")
                    throw TypeError(".probes.Destination.date: object expected");
                message.date = $root.probes.Date.fromObject(object.date, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a Destination message. Also converts values to other types if specified.
         * @function toObject
         * @memberof probes.Destination
         * @static
         * @param {probes.Destination} message Destination
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Destination.toObject = function toObject(message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.specificLocation = "";
                object.generalLocation = options.enums === String ? "LOC_UNKNOWN" : 0;
                object.date = null;
            }
            if (message.specificLocation != null && message.hasOwnProperty("specificLocation"))
                object.specificLocation = message.specificLocation;
            if (message.generalLocation != null && message.hasOwnProperty("generalLocation"))
                object.generalLocation = options.enums === String ? $root.probes.GeneralLocation[message.generalLocation] === undefined ? message.generalLocation : $root.probes.GeneralLocation[message.generalLocation] : message.generalLocation;
            if (message.date != null && message.hasOwnProperty("date"))
                object.date = $root.probes.Date.toObject(message.date, options, _depth + 1);
            return object;
        };

        /**
         * Converts this Destination to JSON.
         * @function toJSON
         * @memberof probes.Destination
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Destination.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Destination
         * @function getTypeUrl
         * @memberof probes.Destination
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Destination.getTypeUrl = function getTypeUrl(prefix) {
            if (prefix === undefined)
                prefix = "type.googleapis.com";
            return prefix + "/probes.Destination";
        };

        return Destination;
    })();

    probes.Probe = (function() {

        /**
         * Properties of a Probe.
         * @typedef {Object} probes.Probe.$Properties
         * @property {string|null} [name] Probe name
         * @property {string|null} [wikipediaUrl] Probe wikipediaUrl
         * @property {Array.<probes.Origin>|null} [origins] Probe origins
         * @property {string|null} [patchImageUrl] Probe patchImageUrl
         * @property {Array.<probes.Destination.$Properties>|null} [destinations] Probe destinations
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */

        /**
         * Properties of a Probe.
         * @memberof probes
         * @interface IProbe
         * @augments probes.Probe.$Properties
         * @deprecated Use probes.Probe.$Properties instead.
         */

        /**
         * Shape of a Probe.
         * @typedef {probes.Probe.$Properties} probes.Probe.$Shape
         */

        /**
         * Constructs a new Probe.
         * @memberof probes
         * @classdesc Represents a Probe.
         * @constructor
         * @param {probes.Probe.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */
        function Probe(properties) {
            this.origins = [];
            this.destinations = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Probe name.
         * @member {string} name
         * @memberof probes.Probe
         * @instance
         */
        Probe.prototype.name = "";

        /**
         * Probe wikipediaUrl.
         * @member {string} wikipediaUrl
         * @memberof probes.Probe
         * @instance
         */
        Probe.prototype.wikipediaUrl = "";

        /**
         * Probe origins.
         * @member {Array.<probes.Origin>} origins
         * @memberof probes.Probe
         * @instance
         */
        Probe.prototype.origins = $util.emptyArray;

        /**
         * Probe patchImageUrl.
         * @member {string} patchImageUrl
         * @memberof probes.Probe
         * @instance
         */
        Probe.prototype.patchImageUrl = "";

        /**
         * Probe destinations.
         * @member {Array.<probes.Destination.$Properties>} destinations
         * @memberof probes.Probe
         * @instance
         */
        Probe.prototype.destinations = $util.emptyArray;

        /**
         * Creates a new Probe instance using the specified properties.
         * @function create
         * @memberof probes.Probe
         * @static
         * @param {probes.Probe.$Properties=} [properties] Properties to set
         * @returns {probes.Probe} Probe instance
         * @type {{
         *   (properties: probes.Probe.$Shape): probes.Probe & probes.Probe.$Shape;
         *   (properties?: probes.Probe.$Properties): probes.Probe;
         * }}
         */
        Probe.create = function create(properties) {
            return new Probe(properties);
        };

        /**
         * Encodes the specified Probe message. Does not implicitly {@link probes.Probe.verify|verify} messages.
         * @function encode
         * @memberof probes.Probe
         * @static
         * @param {probes.Probe.$Properties} message Probe message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Probe.encode = function encode(message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.wikipediaUrl != null && Object.hasOwnProperty.call(message, "wikipediaUrl"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.wikipediaUrl);
            if (message.origins != null && message.origins.length) {
                writer.uint32(/* id 3, wireType 2 =*/26).fork();
                for (let i = 0; i < message.origins.length; ++i)
                    writer.int32(message.origins[i]);
                writer.ldelim();
            }
            if (message.patchImageUrl != null && Object.hasOwnProperty.call(message, "patchImageUrl"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.patchImageUrl);
            if (message.destinations != null && message.destinations.length)
                for (let i = 0; i < message.destinations.length; ++i)
                    $root.probes.Destination.encode(message.destinations[i], writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Probe message, length delimited. Does not implicitly {@link probes.Probe.verify|verify} messages.
         * @function encodeDelimited
         * @memberof probes.Probe
         * @static
         * @param {probes.Probe.$Properties} message Probe message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Probe.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a Probe message from the specified reader or buffer.
         * @function decode
         * @memberof probes.Probe
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {probes.Probe & probes.Probe.$Shape} Probe
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Probe.decode = function decode(reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.probes.Probe(), value;
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.name = value;
                        else
                            delete message.name;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.wikipediaUrl = value;
                        else
                            delete message.wikipediaUrl;
                        continue;
                    }
                case 3: {
                        if (wireType === 2) {
                            if (!(message.origins && message.origins.length))
                                message.origins = [];
                            let end2 = reader.uint32() + reader.pos;
                            while (reader.pos < end2)
                                message.origins.push(reader.int32());
                            continue;
                        }
                        if (wireType !== 0)
                            break;
                        if (!(message.origins && message.origins.length))
                            message.origins = [];
                        message.origins.push(reader.int32());
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.string()).length)
                            message.patchImageUrl = value;
                        else
                            delete message.patchImageUrl;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if (!(message.destinations && message.destinations.length))
                            message.destinations = [];
                        message.destinations.push($root.probes.Destination.decode(reader, reader.uint32(), undefined, _depth + 1));
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
            if (_end !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a Probe message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof probes.Probe
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {probes.Probe & probes.Probe.$Shape} Probe
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Probe.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Probe message.
         * @function verify
         * @memberof probes.Probe
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Probe.verify = function verify(message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.wikipediaUrl != null && message.hasOwnProperty("wikipediaUrl"))
                if (!$util.isString(message.wikipediaUrl))
                    return "wikipediaUrl: string expected";
            if (message.origins != null && message.hasOwnProperty("origins")) {
                if (!Array.isArray(message.origins))
                    return "origins: array expected";
                for (let i = 0; i < message.origins.length; ++i)
                    switch (message.origins[i]) {
                    default:
                        return "origins: enum value[] expected";
                    case 0:
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 8:
                    case 9:
                    case 10:
                    case 7:
                        break;
                    }
            }
            if (message.patchImageUrl != null && message.hasOwnProperty("patchImageUrl"))
                if (!$util.isString(message.patchImageUrl))
                    return "patchImageUrl: string expected";
            if (message.destinations != null && message.hasOwnProperty("destinations")) {
                if (!Array.isArray(message.destinations))
                    return "destinations: array expected";
                for (let i = 0; i < message.destinations.length; ++i) {
                    let error = $root.probes.Destination.verify(message.destinations[i], _depth + 1);
                    if (error)
                        return "destinations." + error;
                }
            }
            return null;
        };

        /**
         * Creates a Probe message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof probes.Probe
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {probes.Probe} Probe
         */
        Probe.fromObject = function fromObject(object, _depth) {
            if (object instanceof $root.probes.Probe)
                return object;
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new $root.probes.Probe();
            if (object.name != null)
                if (typeof object.name !== "string" || object.name.length)
                    message.name = String(object.name);
            if (object.wikipediaUrl != null)
                if (typeof object.wikipediaUrl !== "string" || object.wikipediaUrl.length)
                    message.wikipediaUrl = String(object.wikipediaUrl);
            if (object.origins) {
                if (!Array.isArray(object.origins))
                    throw TypeError(".probes.Probe.origins: array expected");
                message.origins = Array(object.origins.length);
                for (let i = 0; i < object.origins.length; ++i)
                    switch (object.origins[i]) {
                    default:
                        if (typeof object.origins[i] === "number") {
                            message.origins[i] = object.origins[i];
                            break;
                        }
                    case "ORIGIN_UNKNOWN":
                    case 0:
                        message.origins[i] = 0;
                        break;
                    case "ORIGIN_NASA":
                    case 1:
                        message.origins[i] = 1;
                        break;
                    case "ORIGIN_ESA":
                    case 2:
                        message.origins[i] = 2;
                        break;
                    case "ORIGIN_ROSCOSMOS":
                    case 3:
                        message.origins[i] = 3;
                        break;
                    case "ORIGIN_CNSA":
                    case 4:
                        message.origins[i] = 4;
                        break;
                    case "ORIGIN_ISRO":
                    case 5:
                        message.origins[i] = 5;
                        break;
                    case "ORIGIN_JAXA":
                    case 6:
                        message.origins[i] = 6;
                        break;
                    case "ORIGIN_UAESA":
                    case 8:
                        message.origins[i] = 8;
                        break;
                    case "ORIGIN_KARI":
                    case 9:
                        message.origins[i] = 9;
                        break;
                    case "ORIGIN_ISA":
                    case 10:
                        message.origins[i] = 10;
                        break;
                    case "ORIGIN_OTHER":
                    case 7:
                        message.origins[i] = 7;
                        break;
                    }
            }
            if (object.patchImageUrl != null)
                if (typeof object.patchImageUrl !== "string" || object.patchImageUrl.length)
                    message.patchImageUrl = String(object.patchImageUrl);
            if (object.destinations) {
                if (!Array.isArray(object.destinations))
                    throw TypeError(".probes.Probe.destinations: array expected");
                message.destinations = Array(object.destinations.length);
                for (let i = 0; i < object.destinations.length; ++i) {
                    if (typeof object.destinations[i] !== "object")
                        throw TypeError(".probes.Probe.destinations: object expected");
                    message.destinations[i] = $root.probes.Destination.fromObject(object.destinations[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a Probe message. Also converts values to other types if specified.
         * @function toObject
         * @memberof probes.Probe
         * @static
         * @param {probes.Probe} message Probe
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Probe.toObject = function toObject(message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults) {
                object.origins = [];
                object.destinations = [];
            }
            if (options.defaults) {
                object.name = "";
                object.wikipediaUrl = "";
                object.patchImageUrl = "";
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.wikipediaUrl != null && message.hasOwnProperty("wikipediaUrl"))
                object.wikipediaUrl = message.wikipediaUrl;
            if (message.origins && message.origins.length) {
                object.origins = Array(message.origins.length);
                for (let j = 0; j < message.origins.length; ++j)
                    object.origins[j] = options.enums === String ? $root.probes.Origin[message.origins[j]] === undefined ? message.origins[j] : $root.probes.Origin[message.origins[j]] : message.origins[j];
            }
            if (message.patchImageUrl != null && message.hasOwnProperty("patchImageUrl"))
                object.patchImageUrl = message.patchImageUrl;
            if (message.destinations && message.destinations.length) {
                object.destinations = Array(message.destinations.length);
                for (let j = 0; j < message.destinations.length; ++j)
                    object.destinations[j] = $root.probes.Destination.toObject(message.destinations[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this Probe to JSON.
         * @function toJSON
         * @memberof probes.Probe
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Probe.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Probe
         * @function getTypeUrl
         * @memberof probes.Probe
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Probe.getTypeUrl = function getTypeUrl(prefix) {
            if (prefix === undefined)
                prefix = "type.googleapis.com";
            return prefix + "/probes.Probe";
        };

        return Probe;
    })();

    probes.ProbeDatabase = (function() {

        /**
         * Properties of a ProbeDatabase.
         * @typedef {Object} probes.ProbeDatabase.$Properties
         * @property {Array.<probes.Probe.$Properties>|null} [probes] ProbeDatabase probes
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */

        /**
         * Properties of a ProbeDatabase.
         * @memberof probes
         * @interface IProbeDatabase
         * @augments probes.ProbeDatabase.$Properties
         * @deprecated Use probes.ProbeDatabase.$Properties instead.
         */

        /**
         * Shape of a ProbeDatabase.
         * @typedef {probes.ProbeDatabase.$Properties} probes.ProbeDatabase.$Shape
         */

        /**
         * Constructs a new ProbeDatabase.
         * @memberof probes
         * @classdesc Represents a ProbeDatabase.
         * @constructor
         * @param {probes.ProbeDatabase.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
         */
        function ProbeDatabase(properties) {
            this.probes = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProbeDatabase probes.
         * @member {Array.<probes.Probe.$Properties>} probes
         * @memberof probes.ProbeDatabase
         * @instance
         */
        ProbeDatabase.prototype.probes = $util.emptyArray;

        /**
         * Creates a new ProbeDatabase instance using the specified properties.
         * @function create
         * @memberof probes.ProbeDatabase
         * @static
         * @param {probes.ProbeDatabase.$Properties=} [properties] Properties to set
         * @returns {probes.ProbeDatabase} ProbeDatabase instance
         * @type {{
         *   (properties: probes.ProbeDatabase.$Shape): probes.ProbeDatabase & probes.ProbeDatabase.$Shape;
         *   (properties?: probes.ProbeDatabase.$Properties): probes.ProbeDatabase;
         * }}
         */
        ProbeDatabase.create = function create(properties) {
            return new ProbeDatabase(properties);
        };

        /**
         * Encodes the specified ProbeDatabase message. Does not implicitly {@link probes.ProbeDatabase.verify|verify} messages.
         * @function encode
         * @memberof probes.ProbeDatabase
         * @static
         * @param {probes.ProbeDatabase.$Properties} message ProbeDatabase message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProbeDatabase.encode = function encode(message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.probes != null && message.probes.length)
                for (let i = 0; i < message.probes.length; ++i)
                    $root.probes.Probe.encode(message.probes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ProbeDatabase message, length delimited. Does not implicitly {@link probes.ProbeDatabase.verify|verify} messages.
         * @function encodeDelimited
         * @memberof probes.ProbeDatabase
         * @static
         * @param {probes.ProbeDatabase.$Properties} message ProbeDatabase message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProbeDatabase.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer && writer.len ? writer.fork() : writer).ldelim();
        };

        /**
         * Decodes a ProbeDatabase message from the specified reader or buffer.
         * @function decode
         * @memberof probes.ProbeDatabase
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {probes.ProbeDatabase & probes.ProbeDatabase.$Shape} ProbeDatabase
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProbeDatabase.decode = function decode(reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = _target || new $root.probes.ProbeDatabase();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if (!(message.probes && message.probes.length))
                            message.probes = [];
                        message.probes.push($root.probes.Probe.decode(reader, reader.uint32(), undefined, _depth + 1));
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                $util.makeProp(message, "$unknowns", false);
                (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
            }
            if (_end !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a ProbeDatabase message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof probes.ProbeDatabase
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {probes.ProbeDatabase & probes.ProbeDatabase.$Shape} ProbeDatabase
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProbeDatabase.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProbeDatabase message.
         * @function verify
         * @memberof probes.ProbeDatabase
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProbeDatabase.verify = function verify(message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.probes != null && message.hasOwnProperty("probes")) {
                if (!Array.isArray(message.probes))
                    return "probes: array expected";
                for (let i = 0; i < message.probes.length; ++i) {
                    let error = $root.probes.Probe.verify(message.probes[i], _depth + 1);
                    if (error)
                        return "probes." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ProbeDatabase message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof probes.ProbeDatabase
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {probes.ProbeDatabase} ProbeDatabase
         */
        ProbeDatabase.fromObject = function fromObject(object, _depth) {
            if (object instanceof $root.probes.ProbeDatabase)
                return object;
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new $root.probes.ProbeDatabase();
            if (object.probes) {
                if (!Array.isArray(object.probes))
                    throw TypeError(".probes.ProbeDatabase.probes: array expected");
                message.probes = Array(object.probes.length);
                for (let i = 0; i < object.probes.length; ++i) {
                    if (typeof object.probes[i] !== "object")
                        throw TypeError(".probes.ProbeDatabase.probes: object expected");
                    message.probes[i] = $root.probes.Probe.fromObject(object.probes[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ProbeDatabase message. Also converts values to other types if specified.
         * @function toObject
         * @memberof probes.ProbeDatabase
         * @static
         * @param {probes.ProbeDatabase} message ProbeDatabase
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProbeDatabase.toObject = function toObject(message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.probes = [];
            if (message.probes && message.probes.length) {
                object.probes = Array(message.probes.length);
                for (let j = 0; j < message.probes.length; ++j)
                    object.probes[j] = $root.probes.Probe.toObject(message.probes[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this ProbeDatabase to JSON.
         * @function toJSON
         * @memberof probes.ProbeDatabase
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProbeDatabase.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ProbeDatabase
         * @function getTypeUrl
         * @memberof probes.ProbeDatabase
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ProbeDatabase.getTypeUrl = function getTypeUrl(prefix) {
            if (prefix === undefined)
                prefix = "type.googleapis.com";
            return prefix + "/probes.ProbeDatabase";
        };

        return ProbeDatabase;
    })();

    return probes;
})();

export {
  $root as default
};
