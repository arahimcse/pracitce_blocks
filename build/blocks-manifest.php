<?php
// This file is generated. Do not modify it manually.
return array(
	'practice-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/practice-block',
		'version' => '0.1.0',
		'title' => 'Practice Block',
		'category' => 'widgets',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'attributes' => array(
			'showStartingYear' => array(
				'type' => 'boolean'
			),
			'startingYear' => array(
				'type' => 'string'
			)
		),
		'supports' => array(
			'html' => true,
			'color' => array(
				'text' => true,
				'background' => true,
				'link' => true,
				'heading' => true,
				'gradients' => true,
				'button' => true,
				'enableContrastChecker' => true
			),
			'layout' => true,
			'typography' => array(
				'fontSize' => true,
				'fitText' => true,
				'lineHeight' => true,
				'textAlign' => true
			)
		),
		'textdomain' => 'practice-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js'
	)
);
