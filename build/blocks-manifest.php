<?php
// This file is generated. Do not modify it manually.
return array(
	'practice-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'practice-block/extended-query-loop',
		'version' => '0.1.0',
		'title' => 'Extended Query Loop',
		'category' => 'widgets',
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'postType' => array(
				'type' => 'string',
				'default' => 'post'
			),
			'postsPerPage' => array(
				'type' => 'number',
				'default' => 5
			),
			'orderby' => array(
				'type' => 'string',
				'default' => 'date'
			),
			'order' => array(
				'type' => 'string',
				'default' => 'desc'
			),
			'taxonomy' => array(
				'type' => 'string',
				'default' => ''
			),
			'term' => array(
				'type' => 'string',
				'default' => ''
			),
			'metaKey' => array(
				'type' => 'string',
				'default' => ''
			),
			'metaValue' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'editorScript' => 'file:./build/index.js',
		'render' => 'file:./render.php'
	)
);
