/** @type {readonly string[]} */
const disallowedShothands = [
	'animation',
	'background',
	'caret',
	'flex-flow',
	'font',
	'list-style',
	'mask',
	'mask-border',
	'scroll-timeline',
	'text-box',
	'text-decoration',
	'text-emphasis',
	'text-wrap',
	'transition',
	'white-space',
];

/** @type {import('stylelint').Config} */
export default {
	plugins: ['stylelint-attribute-case-sensitivity', 'stylelint-no-default-viewport', 'stylelint-plugin-defensive-css', 'stylelint-root-colors'],
	extends: ['stylelint-config-standard', 'stylelint-config-concentric-order'],
	rules: {
		/**
		 * Avoid errors
		 */
		/* Deprecated */
		// ✅ at-rule-no-deprecated
		// ✅ declaration-property-value-keyword-no-deprecated
		// ✅ media-type-no-deprecated
		// ✅ property-no-deprecated
		// ✅ selector-no-deprecated

		/* Descending */
		'no-descending-specificity': null, // ✅

		/* Duplicate */
		// ✅ declaration-block-no-duplicate-custom-properties
		// ✅ declaration-block-no-duplicate-properties
		// ✅ font-family-no-duplicate-names
		// ✅ keyframe-block-no-duplicate-selectors
		// ✅ no-duplicate-at-import-rules
		// ✅ no-duplicate-selectors

		/* Empty */
		'block-no-empty': null, // ✅
		// ✅ comment-no-empty
		// ✅ no-empty-source

		/* Invalid */
		// ✅ at-charset-rule-no-invalid
		// ✅ at-rule-prelude-no-invalid
		// color-no-invalid-hex
		// ✅ function-calc-no-unspaced-operator
		// ✅ keyframe-declaration-no-important
		// ✅ media-query-no-invalid
		// ✅ named-grid-areas-no-invalid
		// ✅ no-invalid-double-slash-comments
		// ✅ no-invalid-position-at-import-rule
		// ✅ no-invalid-position-declaration
		// ✅ selector-no-invalid
		// ✅ string-no-newline
		// ✅ syntax-string-no-invalid
		// ✅ value-no-invalid

		/* Irregular */
		// ✅ no-irregular-whitespace

		/* Missing */
		// ✅ custom-property-no-missing-var-function
		// ✅ font-family-no-missing-generic-family-keyword
		// ✅ nesting-selector-no-missing-scoping-root

		/* Non-standard */
		// function-linear-gradient-no-nonstandard-direction

		/* Overrides */
		// ✅ declaration-block-no-shorthand-property-overrides

		/* Unmatchable */
		// ✅ selector-anb-no-unmatchable
		// ✅ selector-no-unmatchable

		/* Unknown */
		// ✅ annotation-no-unknown
		// ✅ at-rule-descriptor-no-unknown
		// ✅ at-rule-descriptor-value-no-unknown
		// ✅ at-rule-no-unknown
		// ✅ declaration-property-value-no-unknown
		// function-no-unknown
		// ✅ media-feature-name-no-unknown
		// ✅ media-feature-name-value-no-unknown
		'no-unknown-animations': true,
		'no-unknown-custom-media': true,
		'no-unknown-custom-properties': true,
		// ✅ property-no-unknown
		// ✅ selector-pseudo-class-no-unknown
		// ✅ selector-pseudo-element-no-unknown
		// ✅ selector-type-no-unknown
		// unit-no-unknown

		/**
		 * Enforce conventions
		 */
		/* Allowed, disallowed & required */
		// at-rule-allowed-list
		// at-rule-disallowed-list
		// ✅ at-rule-no-vendor-prefix
		'at-rule-property-required-list': {
			'font-face': ['font-family', 'src'],
		},
		'color-hex-alpha': 'never',
		'color-named': 'never',
		// color-no-hex
		// comment-word-disallowed-list
		'declaration-no-important': true,
		// declaration-property-custom-property-allowed-list
		'declaration-property-unit-allowed-list': {
			'line-height': [],
		},
		// declaration-property-unit-disallowed-list
		// declaration-property-value-allowed-list
		'declaration-property-value-disallowed-list': {
			'text-indent': ['/^-/'], // Use `hanging` keyword instead
		},
		// function-allowed-list
		// function-disallowed-list
		'function-url-no-scheme-relative': true,
		// function-url-scheme-allowed-list
		// function-url-scheme-disallowed-list
		// ✅ length-zero-no-unit
		// media-feature-name-allowed-list
		// media-feature-name-disallowed-list
		// ✅ media-feature-name-no-vendor-prefix
		// media-feature-name-unit-allowed-list
		// media-feature-name-value-allowed-list
		// property-allowed-list
		'property-disallowed-list': [
			...disallowedShothands,

			/* Authors are encouraged to control flexibility using the `flex` shorthand <https://drafts.csswg.org/css-flexbox/#flex-components> */
			'flex-grow',
			'flex-shrink',
			'flex-basis',

			/* Unless authors want those to cascade in separately, it is therefore recommended to use `grid` instead of `grid-template` <https://drafts.csswg.org/css-grid/#explicit-grid-shorthand> */
			'grid-template',
		],
		// ✅ property-no-vendor-prefix
		// rule-nesting-at-rule-required-list
		// rule-selector-property-disallowed-list
		// selector-attribute-name-disallowed-list
		// selector-attribute-operator-allowed-list
		// selector-attribute-operator-disallowed-list
		// selector-combinator-allowed-list
		// selector-combinator-disallowed-list
		'selector-disallowed-list': [
			[/\[\s*(?:part|rel|headers|sandbox|itemprop|aria-labelledby|aria-describedby)\s*=/u],
			{
				message: (selector) => `Disallowed attribute selector \`${selector}\`. Use the "~=" format instead`,
			},
		],
		// selector-no-qualifying-type
		// ✅ selector-no-vendor-prefix
		// selector-pseudo-class-allowed-list
		// selector-pseudo-class-disallowed-list
		// selector-pseudo-element-allowed-list
		// selector-pseudo-element-disallowed-list
		// unit-allowed-list
		// unit-disallowed-list
		// ✅ value-no-vendor-prefix
		// value-type-custom-property-required-list

		/* Case */
		// ✅ function-name-case
		// ✅ selector-type-case
		'value-keyword-case': [
			'lower',
			{
				camelCaseSvgKeywords: true,
			},
		], // ✅

		/* Empty lines */
		'at-rule-empty-line-before': [
			'always',
			{
				except: ['blockless-after-same-name-blockless', 'first-nested'],
				ignore: ['after-comment'],
				ignoreAtRules: ['import'],
			},
		], // ✅
		// ✅ comment-empty-line-before
		// ✅ custom-property-empty-line-before
		// ✅ declaration-empty-line-before
		// ✅ rule-empty-line-before

		/* Layout mappings */
		'property-layout-mappings': [
			'flow-relative',
			{
				ignoreProperties: ['overflow', 'overflow-x', 'overflow-y'], // for Safari 18.7-
			},
		],
		'unit-layout-mappings': 'flow-relative',
		'value-keyword-layout-mappings': 'flow-relative',

		/* Max & min */
		// declaration-property-max-values
		// max-nesting-depth
		// ✅ number-max-precision
		// selector-max-attribute
		// selector-max-class
		// selector-max-combinators
		// selector-max-compound-selectors
		'selector-max-id': 0,
		// selector-max-pseudo-class
		// selector-max-specificity
		// selector-max-type
		'selector-max-universal': [
			1,
			{
				ignoreAfterCombinators: ['+'],
			},
		],
		// time-min-milliseconds

		/* Notation */
		// ✅ alpha-value-notation
		// ✅ color-function-alias-notation
		// ✅ color-function-notation
		// ✅ color-hex-length
		'display-notation': 'full',
		'font-weight-notation': 'numeric',
		// ✅ hue-degree-notation
		// ✅ import-notation
		// ✅ keyframe-selector-notation
		// ✅ lightness-notation
		// ✅ media-feature-range-notation
		'relative-selector-nesting-notation': 'explicit',
		// ✅ selector-not-notation
		// ✅ selector-pseudo-element-colon-notation

		/* Pattern */
		// comment-pattern
		// ✅ container-name-pattern
		// ✅ custom-media-pattern
		'custom-property-pattern': /^_?([a-z][a-z0-9]*)(-[a-z0-9]+)*$/u, // ✅
		// ✅ keyframes-name-pattern
		// ✅ layer-name-pattern
		// ✅ selector-class-pattern
		// ✅ selector-id-pattern
		// selector-nested-pattern

		/* Quotes */
		// ✅ font-family-name-quotes
		// ✅ function-url-quotes
		// ✅ selector-attribute-quotes

		/* Redundant */
		// ✅ block-no-redundant-nested-style-rules
		'declaration-block-no-redundant-longhand-properties': [
			true,
			{
				ignoreShorthands: disallowedShothands,
			},
		], // ✅
		// ✅ shorthand-property-no-redundant-values

		/* Whitespace inside */
		// ✅ comment-whitespace-inside

		/**
		 * [plugin] stylelint-order
		 */
		'order/order': [
			[
				'custom-properties',
				'declarations',
				{
					type: 'at-rule',
					name: 'supports',
					hasBlock: true,
				},
				{
					type: 'at-rule',
					name: 'container',
					hasBlock: true,
				},
				{
					type: 'at-rule',
					name: 'media',
					hasBlock: true,
				},
				'rules',
			],
			{ unspecified: 'bottom' },
		],

		/**
		 * [plugin] stylelint-plugin-defensive-css
		 */
		'defensive-css/require-flex-wrap': true,
		'defensive-css/require-grid-minmax': true,

		/**
		 * [plugin] stylelint-attribute-case-sensitivity
		 */
		'plugin/attribute-case-sensitivity': true,

		/**
		 * [plugin] stylelint-no-default-viewport
		 */
		'plugin/no-default-viewport': true,

		/**
		 * [plugin] stylelint-root-colors
		 */
		'plugin/root-colors': [
			true,
			{
				required: true,
			},
		],
	},
};
