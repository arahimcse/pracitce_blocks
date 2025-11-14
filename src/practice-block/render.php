<?php
// This file is referenced by block.json render
return function( $attributes, $content ) {
    $atts = wp_parse_args( $attributes, [
        'postType' => 'post',
        'postsPerPage' => 5,
        'orderby' => 'date',
        'order' => 'desc',
        'taxonomy' => '',
        'term' => '',
        'metaKey' => '',
        'metaValue' => '',
    ] );

    $args = [
        'post_type' => $atts['postType'],
        'posts_per_page' => (int) $atts['postsPerPage'],
        'orderby' => sanitize_key( $atts['orderby'] ),
        'order' => in_array( strtoupper($atts['order']), ['ASC','DESC'] ) ? $atts['order'] : 'DESC',
    ];

    // Taxonomy filter
    if ( ! empty( $atts['taxonomy'] ) && ! empty( $atts['term'] ) ) {
        $args['tax_query'] = [
            [
                'taxonomy' => sanitize_key( $atts['taxonomy'] ),
                'field'    => 'slug',
                'terms'    => sanitize_text_field( $atts['term'] ),
            ]
        ];
    }

    // Meta filter
    if ( ! empty( $atts['metaKey'] ) && $atts['metaValue'] !== '' ) {
        $args['meta_query'] = [
            [
                'key' => sanitize_key( $atts['metaKey'] ),
                'value' => sanitize_text_field( $atts['metaValue'] ),
                'compare' => '='
            ]
        ];
    }

    $q = new WP_Query( $args );

    // Simple caching for front-end performance (optional)
    if ( ! is_admin() ) {
        $transient_key = 'eql_' . md5( serialize( $args ) );
        $cached = get_transient( $transient_key );
        if ( $cached ) {
            return $cached;
        }
    }
    ob_start();
    if ( $q->have_posts() ) {
        echo '<div class="eql-list">';
        while ( $q->have_posts() ) {
            $q->the_post();
            // Custom markup; you can include template parts instead
            ?>
            <article id="post-<?php the_ID(); ?>" class="eql-item">
                <a href="<?php the_permalink(); ?>">
                    <?php if ( has_post_thumbnail() ) { the_post_thumbnail('medium'); } ?>
                    <h3><?php the_title(); ?></h3>
                </a>
                <div class="excerpt"><?php the_excerpt(); ?></div>
            </article>
            <?php
        }
        echo '</div>';
    } else {
        echo '<div class="eql-empty">No posts found.</div>';
    }
    wp_reset_postdata();

    $html = ob_get_clean();

    if ( ! is_admin() ) {
        set_transient( $transient_key, $html, HOUR_IN_SECONDS ); // cache 1 hour
    }

    return $html;
};
