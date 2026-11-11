import { useRef, useState } from '@wordpress/element';
import {
	MediaUpload,
	MediaUploadCheck,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	Notice,
	SelectControl,
	TextControl,
	TextareaControl,
} from '@wordpress/components';
import { speak } from '@wordpress/a11y';
import { __, sprintf } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

/* eslint-disable jsx-a11y/no-redundant-roles -- Preserve list semantics in Safari when list-style is none. */

export default function Edit( { attributes, setAttributes, clientId } ) {
	const { headline, description, headingLevel, logos } = attributes;
	const [ isEditing, setIsEditing ] = useState( true );
	const nextId = useRef( 0 );
	const addButton = useRef( null );
	const logoButtons = useRef( new Map() );
	const Heading = `h${
		[ 2, 3, 4, 5, 6 ].includes( headingLevel ) ? headingLevel : 2
	}`;
	const completeLogos = logos.filter(
		( logo ) => logo.imageUrl && logo.imageAlt.trim()
	);

	function updateLogo( index, changes ) {
		setAttributes( {
			logos: logos.map( ( logo, position ) =>
				position === index ? { ...logo, ...changes } : logo
			),
		} );
	}

	function moveLogo( index, offset ) {
		const nextLogos = [ ...logos ];
		const destination = index + offset;
		[ nextLogos[ index ], nextLogos[ destination ] ] = [
			nextLogos[ destination ],
			nextLogos[ index ],
		];
		setAttributes( { logos: nextLogos } );
		logoButtons.current.get( logos[ index ].key )?.focus();
		speak(
			sprintf(
				/* translators: %d is the new logo position. */
				__( 'Logo moved to position %d.', 'a11yengine' ),
				destination + 1
			)
		);
	}

	function removeLogo( index ) {
		const nextLogos = logos.filter( ( _, position ) => position !== index );
		const nextLogo = nextLogos[ index ] || nextLogos[ index - 1 ];
		setAttributes( { logos: nextLogos } );
		if ( nextLogo ) {
			logoButtons.current.get( nextLogo.key )?.focus();
		} else {
			addButton.current?.focus();
		}
		speak( __( 'Logo removed.', 'a11yengine' ) );
	}

	return (
		<div { ...useBlockProps( { className: 'a11y-logo-grid-editor' } ) }>
			<EditPreviewToolbar
				isEditing={ isEditing }
				onToggle={ () => setIsEditing( ! isEditing ) }
			/>
			{ isEditing ? (
				<>
					<TextControl
						label={ __( 'Headline', 'a11yengine' ) }
						value={ headline }
						onChange={ ( value ) =>
							setAttributes( { headline: value } )
						}
					/>
					<SelectControl
						label={ __( 'Heading level', 'a11yengine' ) }
						help={ __(
							'Choose the level that follows the page heading hierarchy.',
							'a11yengine'
						) }
						value={ headingLevel }
						options={ [ 2, 3, 4, 5, 6 ].map( ( level ) => ( {
							label: `H${ level }`,
							value: level,
						} ) ) }
						onChange={ ( value ) =>
							setAttributes( { headingLevel: Number( value ) } )
						}
					/>
					<TextareaControl
						label={ __( 'Description', 'a11yengine' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
					{ logos.map( ( logo, index ) => (
						<fieldset
							className="a11y-logo-grid-editor__item"
							key={ logo.key }
						>
							<legend>
								{ sprintf(
									/* translators: %d is the logo number. */
									__( 'Logo %d', 'a11yengine' ),
									index + 1
								) }
							</legend>
							{ logo.imageUrl && (
								<img
									className="a11y-logo-grid-editor__thumbnail"
									src={ logo.imageUrl }
									alt=""
								/>
							) }
							<MediaUploadCheck>
								<MediaUpload
									allowedTypes={ [ 'image' ] }
									value={ logo.imageId }
									onSelect={ ( media ) =>
										updateLogo( index, {
											imageId: media.id,
											imageUrl: media.url,
											imageAlt: media.alt || '',
										} )
									}
									render={ ( { open } ) => (
										<Button
											variant="secondary"
											ref={ ( button ) => {
												if ( button ) {
													logoButtons.current.set(
														logo.key,
														button
													);
												} else {
													logoButtons.current.delete(
														logo.key
													);
												}
											} }
											onClick={ open }
										>
											{ logo.imageUrl
												? __(
														'Replace logo',
														'a11yengine'
												  )
												: __(
														'Choose logo',
														'a11yengine'
												  ) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
							<TextControl
								label={ __(
									'Logo alternative text (required)',
									'a11yengine'
								) }
								help={ __(
									'Use the organization or brand name and any meaningful text in the logo. Do not use the filename.',
									'a11yengine'
								) }
								value={ logo.imageAlt }
								onChange={ ( value ) =>
									updateLogo( index, { imageAlt: value } )
								}
							/>
							{ ( ! logo.imageUrl || ! logo.imageAlt.trim() ) && (
								<Notice
									status="warning"
									isDismissible={ false }
								>
									{ __(
										'Choose an image and enter alternative text. This logo will not appear on the site or in preview until both are provided.',
										'a11yengine'
									) }
								</Notice>
							) }
							<div className="a11y-logo-grid-editor__actions">
								<Button
									variant="secondary"
									disabled={ index === 0 }
									onClick={ () => moveLogo( index, -1 ) }
								>
									{ __( 'Move earlier', 'a11yengine' ) }
								</Button>
								<Button
									variant="secondary"
									disabled={ index === logos.length - 1 }
									onClick={ () => moveLogo( index, 1 ) }
								>
									{ __( 'Move later', 'a11yengine' ) }
								</Button>
								<Button
									variant="secondary"
									isDestructive
									onClick={ () => removeLogo( index ) }
								>
									{ __( 'Remove logo', 'a11yengine' ) }
								</Button>
							</div>
						</fieldset>
					) ) }
					<Button
						variant="primary"
						ref={ addButton }
						onClick={ () => {
							setAttributes( {
								logos: [
									...logos,
									{
										key: `${ clientId }-${ Date.now() }-${ nextId.current++ }`,
										imageId: 0,
										imageUrl: '',
										imageAlt: '',
									},
								],
							} );
							speak(
								__(
									'Logo added. Its fields follow the previous logo.',
									'a11yengine'
								)
							);
						} }
					>
						{ __( 'Add logo', 'a11yengine' ) }
					</Button>
				</>
			) : (
				<div className="a11y-logo-grid">
					<div className="a11y-logo-grid__inner">
						{ headline && (
							<Heading className="a11y-logo-grid__headline">
								{ headline }
							</Heading>
						) }
						{ description && (
							<p className="a11y-logo-grid__description">
								{ description }
							</p>
						) }
						{ completeLogos.length > 0 && (
							<ul className="a11y-logo-grid__logos" role="list">
								{ completeLogos.map( ( logo ) => (
									<li
										className="a11y-logo-grid__logo"
										key={ logo.key }
									>
										<img
											src={ logo.imageUrl }
											alt={ logo.imageAlt.trim() }
										/>
									</li>
								) ) }
							</ul>
						) }
					</div>
				</div>
			) }
		</div>
	);
}
