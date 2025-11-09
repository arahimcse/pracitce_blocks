/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
import { registerBlockType } from '@wordpress/blocks';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * All files containing `style` keyword are bundled together. The code used
 * gets applied both to the front of your site and to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './style.scss';

/**
 * Internal dependencies
 */
import Edit from './edit';
import metadata from './block.json';

/**
 * Every block starts by registering a new block type definition.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */

/**
 * set custome icon
 */
const practiceIcon = (
<svg 
	width="24px" 
	height="24px" 
	viewBox="0 0 1.92 1.92" 
	aria-hidden="true" 
	role="img" 
	class="iconify iconify--medical-icon" 
	preserveAspectRatio="xMidYMid meet">
		<path d="M1.64 0.883c0.158 0 0.252 0.094 0.252 0.238v0.674c0 0.052 -0.005 0.094 -0.005 0.094H1.166V1.235h-0.029l-0.134 0.2c-0.022 0.03 -0.066 0.044 -0.101 0.044H0.588a0.094 0.094 0 0 1 -0.094 -0.094c0 -0.052 0.042 -0.093 0.094 -0.093h0.286l0.198 -0.3c0.048 -0.072 0.136 -0.107 0.215 -0.107 0 0.211 0.052 0.3 0.147 0.3v0.35a0.075 0.075 0 0 0 -0.045 0.069 0.074 0.074 0 0 0 0.074 0.075c0.041 0 0.075 -0.034 0.075 -0.076 0 -0.031 -0.019 -0.057 -0.045 -0.069v-0.35c0.095 0 0.147 -0.089 0.147 -0.3zm-0.059 0c-0.002 0.216 -0.039 0.244 -0.117 0.244 -0.078 0 -0.116 -0.028 -0.117 -0.244zm-0.119 -0.486a0.215 0.215 0 0 1 0.215 0.216 0.215 0.215 0 0 1 -0.215 0.215 0.216 0.216 0 0 1 -0.216 -0.215 0.216 0.216 0 0 1 0.216 -0.216" fill="#000000" />
		<path d="M0.932 0.426a0.048 0.048 0 1 0 0 -0.095 0.048 0.048 0 0 0 0 0.095" fill="#000000" />
		<path d="M0.591 0.163a0.068 0.068 0 1 0 0 -0.136 0.068 0.068 0 0 0 0 0.136" fill="#000000" />
		<path d="M0.222 0.164a0.069 0.069 0 0 0 0.069 -0.068A0.069 0.069 0 0 0 0.222 0.027a0.069 0.069 0 0 0 -0.069 0.068 0.069 0.069 0 0 0 0.069 0.068" fill="#000000" />
		<path d="M0.867 0.838a0.028 0.028 0 0 0 0.028 0.028 0.028 0.028 0 0 0 0.028 -0.028v-0.167h0.022v0.167c0 0.015 0.013 0.028 0.028 0.028a0.028 0.028 0 0 0 0.028 -0.028V0.525h0.022v0.106c0 0.012 0.009 0.021 0.021 0.021a0.021 0.021 0 0 0 0.021 -0.021v-0.121c0 -0.034 -0.03 -0.061 -0.063 -0.061 0 0 -0.129 0 -0.13 0l-0.042 -0.004 -0.054 -0.188c-0.022 -0.076 -0.085 -0.073 -0.085 -0.073h-0.175s-0.063 -0.002 -0.085 0.073l-0.028 0.098 -0.028 -0.098c-0.022 -0.076 -0.085 -0.073 -0.085 -0.073H0.154s-0.063 -0.002 -0.085 0.073L0.015 0.448c-0.005 0.018 0.003 0.034 0.019 0.039 0.015 0.004 0.032 -0.006 0.037 -0.02L0.123 0.281h0.026L0.072 0.601h0.068v0.227c0 0.019 0.015 0.034 0.034 0.034 0.019 0 0.034 -0.015 0.034 -0.034v-0.227h0.029v0.227a0.034 0.034 0 0 0 0.068 0v-0.227h0.067L0.295 0.281h0.026l0.053 0.185c0.004 0.012 0.015 0.022 0.028 0.021 0.013 0.001 0.027 -0.009 0.03 -0.021l0.053 -0.185h0.024v0.54a0.04 0.04 0 0 0 0.08 0V0.514h0.029v0.307a0.04 0.04 0 0 0 0.08 0V0.281h0.026l0.049 0.178c0.003 0.011 0.014 0.021 0.026 0.025l0.068 0.019v0.335z" fill="#000000" />
	</svg>
	);
registerBlockType( metadata.name, {
	/**
	 * Custome Icon and ignore the defult smily
	 */
	icon:practiceIcon,
	/**
	 * @see ./edit.js
	 */
	edit: Edit,
} );
