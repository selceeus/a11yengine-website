import { useState } from '@wordpress/element';
import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { Button, TextControl, TextareaControl } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

/* eslint-disable jsx-a11y/no-redundant-roles -- Safari can drop list semantics when lists use grid or flex. */

export default function Edit( { attributes, setAttributes } ) {
	const { artworkId, artworkUrl, artworkAlt, headline, description, steps } =
		attributes;
	const [ isEditing, setIsEditing ] = useState( true );
	const updateStep = ( index, key, value ) => {
		const nextSteps = steps.map( ( step, stepIndex ) =>
			stepIndex === index ? { ...step, [ key ]: value } : step
		);
		setAttributes( { steps: nextSteps } );
	};

	return (
		<div
			{ ...useBlockProps( { className: 'alignfull a11y-beta-editor' } ) }
		>
			<EditPreviewToolbar
				isEditing={ isEditing }
				onToggle={ () => setIsEditing( ! isEditing ) }
			/>
			{ isEditing ? (
				<>
					<MediaUploadCheck>
						<MediaUpload
							allowedTypes={ [ 'image' ] }
							value={ artworkId }
							onSelect={ ( media ) =>
								setAttributes( {
									artworkId: media.id,
									artworkUrl: media.url,
									artworkAlt: media.alt || '',
								} )
							}
							render={ ( { open } ) => (
								<Button variant="secondary" onClick={ open }>
									{ artworkUrl
										? __(
												'Replace process artwork',
												'a11yengine'
										  )
										: __(
												'Choose process artwork',
												'a11yengine'
										  ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					<TextControl
						label={ __( 'Artwork description', 'a11yengine' ) }
						help={ __(
							'Describe meaningful artwork; leave blank if it is decorative.',
							'a11yengine'
						) }
						value={ artworkAlt }
						onChange={ ( value ) =>
							setAttributes( { artworkAlt: value } )
						}
					/>
					<TextControl
						label={ __( 'Heading', 'a11yengine' ) }
						value={ headline }
						onChange={ ( value ) =>
							setAttributes( { headline: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Introduction', 'a11yengine' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
					{ steps.map( ( step, index ) => (
						<div
							className="a11y-beta-editor__item"
							key={ `step-${ index }` }
						>
							<TextControl
								label={ sprintf(
									/* translators: %d is the step number. */
									__( 'Step %d heading', 'a11yengine' ),
									index + 1
								) }
								value={ step.title }
								onChange={ ( value ) =>
									updateStep( index, 'title', value )
								}
							/>
							<TextareaControl
								label={ sprintf(
									/* translators: %d is the step number. */
									__( 'Step %d description', 'a11yengine' ),
									index + 1
								) }
								value={ step.description }
								onChange={ ( value ) =>
									updateStep( index, 'description', value )
								}
							/>
							<Button
								variant="secondary"
								isDestructive
								onClick={ () =>
									setAttributes( {
										steps: steps.filter(
											( _, stepIndex ) =>
												stepIndex !== index
										),
									} )
								}
							>
								{ sprintf(
									/* translators: %d is the step number. */
									__( 'Remove step %d', 'a11yengine' ),
									index + 1
								) }
							</Button>
						</div>
					) ) }
					<Button
						variant="primary"
						onClick={ () =>
							setAttributes( {
								steps: [
									...steps,
									{ title: '', description: '' },
								],
							} )
						}
					>
						{ __( 'Add step', 'a11yengine' ) }
					</Button>
				</>
			) : (
				<section className="a11y-beta-process a11y-beta-accent">
					<div className="a11y-beta-process__art">
						{ artworkUrl ? (
							<img src={ artworkUrl } alt={ artworkAlt } />
						) : (
							<span
								className="a11y-beta-gear"
								aria-hidden="true"
							/>
						) }
					</div>
					<div className="a11y-beta-process__content">
						<header>
							<h2>{ headline }</h2>
							<p>{ description }</p>
						</header>
						<ol className="a11y-beta-process__steps" role="list">
							{ steps.map( ( step, index ) => (
								<li key={ `step-${ index }` }>
									<span className="a11y-beta-process__number">
										{ index + 1 }
									</span>
									<div>
										<h3>{ step.title }</h3>
										<p>{ step.description }</p>
									</div>
								</li>
							) ) }
						</ol>
					</div>
				</section>
			) }
		</div>
	);
}
